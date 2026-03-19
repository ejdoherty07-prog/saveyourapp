import { 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  query, 
  where, 
  orderBy, 
  addDoc, 
  increment, 
  writeBatch,
  Firestore,
  collectionGroup,
  updateDoc,
  deleteDoc
} from "firebase/firestore";
import { SavingsGoal, Transaction, UserProfile } from "./types";

/**
 * Initializes a new user profile or returns the existing one.
 * Also checks if a streak needs resetting due to inactivity.
 */
export const initializeUser = async (db: Firestore, uid: string, email: string | null, displayName: string | null) => {
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);

  if (!userSnap.exists()) {
    const newUser: UserProfile = {
      uid,
      email,
      displayName,
      totalSavings: 0,
      currentStreak: 0,
      longestStreak: 0,
      lastContributionDate: null,
      completedGoalsCount: 0,
      badges: [],
      rainyDayFundTargetAmount: 1000,
      onboardingComplete: false,
    };
    await setDoc(userRef, newUser);

    // Every new user gets a default "Safety Net" (Rainy Day Fund)
    const goalRef = collection(db, "users", uid, "savingsGoals");
    await addDoc(goalRef, {
      userId: uid,
      name: "Safety Net",
      targetAmount: 1000,
      currentAmount: 0,
      icon: "Shield",
      isRainyDayFund: true,
      createdAt: new Date().toISOString(),
    });
    
    return newUser;
  }

  const userData = userSnap.data() as UserProfile;
  
  // Logic to break the streak if the user missed more than 24 hours
  if (userData.lastContributionDate) {
    const lastDate = new Date(userData.lastContributionDate);
    const today = new Date();
    lastDate.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);
    
    const diffTime = today.getTime() - lastDate.getTime();
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
    
    // If more than 1 day has passed since the last contribution day, reset streak
    if (diffDays > 1 && userData.currentStreak > 0) {
      await updateDoc(userRef, { currentStreak: 0 });
      return { ...userData, currentStreak: 0 };
    }
  }

  return userData;
};

/**
 * Completes the onboarding process, setting the user's name and initial targets.
 */
export const completeOnboarding = async (
  db: Firestore, 
  uid: string, 
  data: { 
    displayName: string; 
    rdfTarget: number; 
    firstGoal?: { name: string; target: number } 
  }
) => {
  const batch = writeBatch(db);
  const userRef = doc(db, "users", uid);
  
  batch.update(userRef, {
    displayName: data.displayName,
    rainyDayFundTargetAmount: data.rdfTarget,
    onboardingComplete: true
  });

  // Update the auto-generated Safety Net goal with the user's chosen target
  const goalsRef = collection(db, "users", uid, "savingsGoals");
  const q = query(goalsRef, where("isRainyDayFund", "==", true));
  const snap = await getDocs(q);
  
  if (!snap.empty) {
    const rdfDocRef = doc(db, "users", uid, "savingsGoals", snap.docs[0].id);
    batch.update(rdfDocRef, { targetAmount: data.rdfTarget });
  }

  // Create an optional first custom goal if provided
  if (data.firstGoal && data.firstGoal.name) {
    const newGoalRef = doc(collection(db, "users", uid, "savingsGoals"));
    batch.set(newGoalRef, {
      userId: uid,
      name: data.firstGoal.name,
      targetAmount: data.firstGoal.target,
      currentAmount: 0,
      icon: "Target",
      isRainyDayFund: false,
      createdAt: new Date().toISOString(),
    });
  }

  await batch.commit();
};

/**
 * Creates a new savings goal for a user.
 */
export const createGoal = async (
  db: Firestore, 
  uid: string, 
  data: { name: string; targetAmount: number; icon: string; deadline?: string }
) => {
  const goalRef = collection(db, "users", uid, "savingsGoals");
  await addDoc(goalRef, {
    userId: uid,
    name: data.name,
    targetAmount: data.targetAmount,
    currentAmount: 0,
    icon: data.icon,
    deadline: data.deadline || null,
    isRainyDayFund: false,
    createdAt: new Date().toISOString(),
  });
};

/**
 * Records a new savings contribution. This is the "Heart" of the app logic.
 * It updates: Total Savings, Goal Progress, Streaks, and Awards Badges.
 */
export const addContribution = async (db: Firestore, uid: string, goalId: string, amount: number, description: string) => {
  if (amount <= 0) throw new Error("Amount must be positive.");

  const batch = writeBatch(db);
  const goalRef = doc(db, "users", uid, "savingsGoals", goalId);
  const goalSnap = await getDoc(goalRef);
  
  if (!goalSnap.exists()) throw new Error("Goal not found.");
  const goalData = goalSnap.data() as SavingsGoal;

  const newGoalAmount = goalData.currentAmount + amount;
  const wasNotCompleted = goalData.currentAmount < goalData.targetAmount;
  const isNowCompleted = newGoalAmount >= goalData.targetAmount;

  // 1. Update Goal Amount
  batch.update(goalRef, { currentAmount: increment(amount) });

  // 2. Record Transaction Ledger
  const transRef = doc(collection(db, "users", uid, "savingsGoals", goalId, "transactions"));
  const transaction: Omit<Transaction, 'id'> = {
    userId: uid,
    goalId,
    goalName: goalData.name,
    amount,
    transactionDate: new Date().toISOString(),
    type: 'deposit',
    description: description || "Manual savings"
  };
  batch.set(transRef, transaction);

  // 3. Handle User Profile Updates (Streaks & Badges)
  const userRef = doc(db, "users", uid);
  const userSnap = await getDoc(userRef);
  const userData = userSnap.data() as UserProfile;
  
  const today = new Date().toISOString().split('T')[0];
  const lastDate = userData.lastContributionDate ? userData.lastContributionDate.split('T')[0] : null;
  
  let newStreak = userData.currentStreak || 0;
  if (!lastDate) {
    newStreak = 1;
  } else if (lastDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split('T')[0];
    newStreak = (lastDate === yesterdayStr) ? newStreak + 1 : 1;
  }

  const newLongest = Math.max(userData.longestStreak, newStreak);
  const badges = new Set(userData.badges || []);
  
  // Badge Award Logic
  if (badges.size === 0) badges.add('first-contribution');
  if (newStreak >= 7) badges.add('streak-7');
  if (newStreak >= 30) badges.add('streak-30');
  if (wasNotCompleted && isNowCompleted) badges.add('goal-crusher');

  batch.update(userRef, {
    totalSavings: increment(amount),
    currentStreak: newStreak,
    longestStreak: newLongest,
    lastContributionDate: new Date().toISOString(),
    completedGoalsCount: (wasNotCompleted && isNowCompleted) ? increment(1) : increment(0),
    badges: Array.from(badges)
  });

  await batch.commit();
};

export const getGoals = async (db: Firestore, uid: string) => {
  const q = query(collection(db, "users", uid, "savingsGoals"), orderBy("createdAt", "desc"));
  const snap = await getDocs(q);
  return snap.docs.map(d => ({ id: d.id, ...d.data() } as SavingsGoal));
};

export const deleteGoal = async (db: Firestore, uid: string, goalId: string) => {
  const goalRef = doc(db, "users", uid, "savingsGoals", goalId);
  const snap = await getDoc(goalRef);
  if (!snap.exists()) return;
  const data = snap.data() as SavingsGoal;
  if (data.isRainyDayFund) throw new Error("Safety Net cannot be deleted.");

  const batch = writeBatch(db);
  batch.update(doc(db, "users", uid), { totalSavings: increment(-data.currentAmount) });
  batch.delete(goalRef);
  await batch.commit();
};

export const getTransactions = async (db: Firestore, uid: string) => {
  // We removed the 'orderBy' from the Firestore query to avoid needing a composite index.
  // Firestore queries combining equality filters with sorting on different fields require manual index creation.
  const q = query(
    collectionGroup(db, "transactions"), 
    where("userId", "==", uid)
  );
  
  const snap = await getDocs(q);
  
  // We perform the sorting in-memory instead. 
  // This is safe and performant for user-specific transaction lists.
  return snap.docs
    .map(d => ({ id: d.id, ...d.data() } as Transaction))
    .sort((a, b) => {
      // Sort newest first
      return new Date(b.transactionDate).getTime() - new Date(a.transactionDate).getTime();
    });
};