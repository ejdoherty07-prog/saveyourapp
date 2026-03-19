'use server';
/**
 * @fileOverview This file implements a Genkit flow for generating personalized motivational messages and savings tips.
 *
 * - generatePersonalizedMotivation - A function that generates a personalized motivational message.
 * - GenerateMotivationInput - The input type for the generatePersonalizedMotivation function.
 * - GenerateMotivationOutput - The return type for the generatePersonalizedMotivation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMotivationInputSchema = z.object({
  username: z.string().describe('The name of the user.'),
  totalSavingsAmount: z.number().describe('The total amount of money the user has saved across all goals.'),
  currentStreak: z.number().describe('The number of consecutive days or periods the user has made a savings contribution.'),
  completedGoalsCount: z.number().describe('The total number of savings goals the user has successfully completed.'),
  rainyDayFundTargetAmount: z.number().describe('The target amount for the user\'s Rainy Day Fund.'),
  rainyDayFundCurrentAmount: z.number().describe('The current amount saved in the user\'s Rainy Day Fund.'),
  activeGoals: z.array(z.object({
    name: z.string().describe('The name of the active savings goal.'),
    currentAmount: z.number().describe('The current amount saved for this goal.'),
    targetAmount: z.number().describe('The target amount for this goal.'),
  })).describe('A list of the user\'s currently active savings goals with their progress.'),
});
export type GenerateMotivationInput = z.infer<typeof GenerateMotivationInputSchema>;

const GenerateMotivationOutputSchema = z.object({
  message: z.string().describe('A personalized motivational message or savings tip.'),
});
export type GenerateMotivationOutput = z.infer<typeof GenerateMotivationOutputSchema>;

export async function generatePersonalizedMotivation(input: GenerateMotivationInput): Promise<GenerateMotivationOutput> {
  return generatePersonalizedMotivationFlow(input);
}

const personalizedMotivationPrompt = ai.definePrompt({
  name: 'personalizedMotivationPrompt',
  input: {schema: GenerateMotivationInputSchema},
  output: {schema: GenerateMotivationOutputSchema},
  prompt: `You are a positive and encouraging financial coach named "SaveYour Coach". Your goal is to provide a personalized motivational message or a helpful savings tip to the user.

User Data:
- Name: {{{username}}}
- Total Savings: $ {{totalSavingsAmount}}
- Current Savings Streak: {{{currentStreak}}} days
- Completed Goals: {{{completedGoalsCount}}}

Rainy Day Fund Progress:
- Target: $ {{rainyDayFundTargetAmount}}
- Current: $ {{rainyDayFundCurrentAmount}}

{{#if activeGoals.length}}
Active Goals:
{{#each activeGoals}}
- Goal '{{{name}}}': Saved $ {{currentAmount}} out of $ {{targetAmount}}
{{/each}}
{{else}}
You currently have no active goals.
{{/if}}

Based on the above information, craft a warm, supportive, and concise motivational message (around 2-3 sentences).
The message should:
1.  Acknowledge their overall progress ("total savings" is a good metric).
2.  Highlight their streak if it's significant (e.g., greater than 0).
3.  Celebrate completed goals if any.
4.  Encourage continued saving towards their Rainy Day Fund and active goals.
5.  Optionally include a simple, actionable savings tip that relates to their current situation (e.g., if they have no active goals, suggest setting one; if they have a long streak, commend consistency).
`,
});

const generatePersonalizedMotivationFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedMotivationFlow',
    inputSchema: GenerateMotivationInputSchema,
    outputSchema: GenerateMotivationOutputSchema,
  },
  async (input) => {
    const {output} = await personalizedMotivationPrompt(input);
    return output!;
  }
);
