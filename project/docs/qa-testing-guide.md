# SaveYour QA Testing Guide

This guide is designed for manual testing of the SaveYour application. Follow these steps to ensure the app meets startup-quality standards for reliability, security, and user experience.

---

## 1. Authentication & Onboarding
- [ ] **Sign Up**: Create a new account with email/password. Verify you are redirected to `/onboarding`.
- [ ] **AuthGuard**: Try to navigate to `/dashboard` directly via the URL while logged out. Verify it redirects you to `/auth`.
- [ ] **Step 1 (Name)**: Try to proceed without entering a name. Verify a descriptive toast error appears.
- [ ] **Step 2 (Safety Net)**: Enter a non-numeric value or leave it blank. Verify it defaults correctly or shows a warning.
- [ ] **Step 3 (First Vision)**: Create an optional goal. Verify that upon finishing, both the "Safety Net" and your "Custom Goal" appear on the dashboard.
- [ ] **Log Out**: Verify that signing out clears the session and returns you to the landing page.

## 2. Savings Goals (Visions)
- [ ] **Creation**: Open the "New Vision" modal. Select different icons and verify the selection is highlighted.
- [ ] **Validation**: Try to save a goal with a $0 target. Verify the app prevents this.
- [ ] **Progress Bars**: Add a goal with a $100 target. Verify the bar is empty (0%).
- [ ] **Icon Mapping**: Ensure the icon you selected in the modal is the one that appears on the goal card.

## 3. Contributions (Adding Savings)
- [ ] **Goal Selection**: Open "Add Savings". Verify only your active goals appear in the dropdown.
- [ ] **Deposit Logic**: Add $10 to a goal. Verify:
    - The dashboard "Total Savings" increases by $10.
    - The goal card progress bar moves.
    - The "Success" checkmark animation plays.
- [ ] **Ledger Entry**: Navigate to the "Ledger" (Transactions) page. Verify the $10 deposit appears with the correct date and note.
- [ ] **Negative Values**: Try to enter `-50` in the amount field. Verify the "Confirm" button is disabled or an error toast appears.

## 4. Streaks & Gamification
- [ ] **First Streak**: Make your first deposit. Verify the dashboard shows "1 Day" streak.
- [ ] **Streak Persistence**: Refresh the page. Verify the streak count remains.
- [ ] **Record High**: Ensure "Best Record" (Longest Streak) updates if the current streak exceeds it.
- [ ] **Badge Unlocking**: Check the "Rewards" page. The "First Step" badge should be colorful (unlocked), while "One Week" should be muted (locked).

## 5. Mobile Responsiveness
- [ ] **Bottom Navigation**: On a mobile screen, verify the floating bottom bar is visible and icons are easy to tap.
- [ ] **Dialogs**: Open the "Add Savings" modal on mobile. Ensure the keyboard doesn't hide the "Confirm" button.
- [ ] **Scrolling**: Ensure the dashboard scrolls smoothly and cards don't bleed off the edge of the screen.

---

## Edge Cases to Break the App (The "Senior QA" Suite)
1. **The Penny Test**: Add exactly `$0.01`. Does the math handle decimals correctly?
2. **The Long Vision**: Create a goal named `A very very very very long goal name that might wrap and break the layout`. Does it truncate or wrap gracefully?
3. **The Over-Saver**: Save more than the target amount (e.g., save $150 for a $100 goal). Does the progress bar stay at 100% or break out of its container?
4. **The Rapid Clicker**: Click the "Confirm Deposit" button three times very quickly. Does it save three times (bad) or disable after the first click (good)?

---

## Top 5 Manual Tests to Run First
1. **The "Full Loop"**: Sign up -> Onboard -> Create Goal -> Add $5 -> View Ledger -> Sign Out.
2. **Badge Logic**: Save once to verify "First Step" badge unlocks immediately.
3. **Safety Net Focus**: Check if the "Safety Net" card on the dashboard shows the specific target you set during onboarding.
4. **AI Coach**: Wait 2 seconds on the dashboard for the "Coach" card to load. Verify it gives a personalized tip using your name.
5. **Ledger Accuracy**: Ensure the "Ledger" shows the most recent transaction at the very top.