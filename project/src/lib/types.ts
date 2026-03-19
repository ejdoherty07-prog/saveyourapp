/**
 * @fileOverview Core type definitions for the SaveYour application.
 * These interfaces define the structure of our data in Firestore.
 */

export interface UserProfile {
  uid: string;
  email: string | null;
  displayName: string | null;
  totalSavings: number;
  currentStreak: number;
  longestStreak: number;
  lastContributionDate: string | null; // ISO Date String
  completedGoalsCount: number;
  badges: BadgeType[];
  rainyDayFundTargetAmount: number;
  onboardingComplete?: boolean;
}

export interface SavingsGoal {
  id: string;
  userId: string;
  name: string;
  targetAmount: number;
  currentAmount: number;
  deadline?: string; // ISO Date String
  icon: string; // Identifier for Lucide icons
  isRainyDayFund: boolean;
  createdAt: string; // ISO Date String
}

export interface Transaction {
  id: string;
  userId: string;
  goalId: string;
  goalName: string;
  amount: number;
  transactionDate: string; // ISO Date String
  type: 'deposit' | 'withdrawal';
  description: string;
}

/**
 * Badge System Constants
 */
export type BadgeType = 
  | 'first-contribution' 
  | 'streak-7' 
  | 'streak-30' 
  | 'goal-crusher' 
  | 'rdf-halfway' 
  | 'rdf-complete';

export interface BadgeDetail {
  label: string;
  description: string;
  icon: string;
}

export const BADGE_DETAILS: Record<BadgeType, BadgeDetail> = {
  'first-contribution': { 
    label: 'First Step', 
    description: 'You made your first contribution!', 
    icon: 'Sparkles' 
  },
  'streak-7': { 
    label: 'One Week', 
    description: 'You saved for 7 days in a row.', 
    icon: 'Flame' 
  },
  'streak-30': { 
    label: 'One Month', 
    description: '30 days of consistent saving!', 
    icon: 'Trophy' 
  },
  'goal-crusher': { 
    label: 'Goal Hit', 
    description: 'You reached one of your goals.', 
    icon: 'Target' 
  },
  'rdf-halfway': { 
    label: 'Halfway There', 
    description: 'Your safety net is 50% funded.', 
    icon: 'ShieldCheck' 
  },
  'rdf-complete': { 
    label: 'Safety Net Ready', 
    description: 'Your emergency fund is fully funded.', 
    icon: 'Shield' 
  },
};
