'use server';
/**
 * @fileOverview A Genkit flow for generating a daily summary of gym activities.
 *
 * - dailyGymActivitySummary - A function that handles the generation of the daily gym activity summary.
 * - DailyGymActivitySummaryInput - The input type for the dailyGymActivitySummary function.
 * - DailyGymActivitySummaryOutput - The return type for the dailyGymActivitySummary function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const DailyGymActivitySummaryInputSchema = z.object({
  currentDate: z.string().describe('The current date for which the summary is being generated.'),
  newSignUps: z
    .array(z.string())
    .describe('List of new member sign-ups, e.g., "John Doe (Premium Membership)".'),
  attendanceHighlights: z
    .array(z.string())
    .describe('Highlights from daily attendance, e.g., "Yoga class had 90% attendance".'),
  pendingIssues: z
    .array(z.string())
    .describe('List of any pending operational issues or concerns, e.g., "Equipment maintenance needed for treadmill 3".'),
});
export type DailyGymActivitySummaryInput = z.infer<typeof DailyGymActivitySummaryInputSchema>;

const DailyGymActivitySummaryOutputSchema = z.object({
  summary: z.string().describe('A concise daily summary of key gym activities.'),
});
export type DailyGymActivitySummaryOutput = z.infer<typeof DailyGymActivitySummaryOutputSchema>;

export async function dailyGymActivitySummary(
  input: DailyGymActivitySummaryInput
): Promise<DailyGymActivitySummaryOutput> {
  return dailyGymActivitySummaryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'dailyGymActivitySummaryPrompt',
  input: {schema: DailyGymActivitySummaryInputSchema},
  output: {schema: DailyGymActivitySummaryOutputSchema},
  prompt: `You are an AI assistant for the FitAdmin Hub, a gym management system. Your task is to provide a concise daily summary of key gym activities for an admin.

Current Date: {{{currentDate}}}

New Member Sign-ups:
{{#if newSignUps}}
  {{#each newSignUps}}- {{{this}}}
  {{/each}}
{{else}}
  No new sign-ups today.
{{/if}}

Attendance Highlights:
{{#if attendanceHighlights}}
  {{#each attendanceHighlights}}- {{{this}}}
  {{/each}}
{{else}}
  No specific attendance highlights today.
{{/if}}

Pending Issues:
{{#if pendingIssues}}
  {{#each pendingIssues}}- {{{this}}}
  {{/each}}
{{else}}
  No pending issues reported today.
{{/if}}

Based on the information above, provide a concise, easy-to-read daily summary of the gym's operational status. Focus on important updates and actionable insights for an admin.
`,
});

const dailyGymActivitySummaryFlow = ai.defineFlow(
  {
    name: 'dailyGymActivitySummaryFlow',
    inputSchema: DailyGymActivitySummaryInputSchema,
    outputSchema: DailyGymActivitySummaryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
