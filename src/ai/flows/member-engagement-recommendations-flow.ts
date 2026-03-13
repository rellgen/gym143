'use server';
/**
 * @fileOverview A Genkit flow for generating member engagement recommendations.
 *
 * - getMemberEngagementRecommendations - A function that analyzes member data and provides re-engagement recommendations.
 * - MemberEngagementRecommendationsInput - The input type for the getMemberEngagementRecommendations function.
 * - MemberEngagementRecommendationsOutput - The return type for the getMemberEngagementRecommendations function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const MemberEngagementRecommendationsInputSchema = z.object({
  members: z.array(
    z.object({
      id: z.string().describe('Unique identifier for the member.'),
      name: z.string().describe('The name of the member.'),
      membershipType: z.string().describe('The type of membership the member has.'),
      lastAttendanceDate: z.string().optional().describe('The date of the member\'s last attendance, in YYYY-MM-DD format. Null if never attended or attendance data is unavailable.'),
      membershipExpiryDaysRemaining: z.number().optional().describe('The number of days until the member\'s membership expires. Null if not applicable or perpetual.'),
    })
  ).describe('An array of gym member data.'),
});
export type MemberEngagementRecommendationsInput = z.infer<typeof MemberEngagementRecommendationsInputSchema>;

const MemberEngagementRecommendationSchema = z.object({
  memberId: z.string().describe('The unique identifier of the at-risk member.'),
  memberName: z.string().describe('The name of the at-risk member.'),
  riskReason: z.string().describe('A concise reason why the member is considered at risk (e.g., "inactive attendance", "membership expiring soon", "both inactive and expiring").'),
  recommendation: z.string().describe('A tailored, actionable recommendation for re-engagement (e.g., "Offer a free personal training session.", "Send a personalized email campaign with new class schedules.").'),
});

const MemberEngagementRecommendationsOutputSchema = z.object({
  recommendations: z.array(MemberEngagementRecommendationSchema).describe('An array of recommendations for at-risk members.'),
});
export type MemberEngagementRecommendationsOutput = z.infer<typeof MemberEngagementRecommendationsOutputSchema>;

export async function getMemberEngagementRecommendations(input: MemberEngagementRecommendationsInput): Promise<MemberEngagementRecommendationsOutput> {
  return memberEngagementRecommendationsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'memberEngagementRecommendationsPrompt',
  input: { schema: MemberEngagementRecommendationsInputSchema },
  output: { schema: MemberEngagementRecommendationsOutputSchema },
  prompt: `You are an AI Admin Assistant for a gym. Your primary goal is to help improve member retention and satisfaction by proactively identifying at-risk members and suggesting re-engagement strategies.

Analyze the provided list of gym members. Identify members who are at risk of churning or are inactive based on the following criteria:
-   **Inactivity**: If a member's 'lastAttendanceDate' is more than 30 days ago, or if it's missing (implying no attendance or very old data).
-   **Membership Expiry**: If a member's 'membershipExpiryDaysRemaining' is less than or equal to 30 days.

For each identified at-risk member, provide:
1.  A 'riskReason' explaining why they are at risk (e.g., "inactive attendance", "membership expiring soon", "both inactive and expiring").
2.  A 'recommendation' offering a tailored, actionable strategy to re-engage them. The recommendation should be professional and encouraging.

Here is the data for all gym members:

{{#if members}}
{{#each members}}
Member ID: {{this.id}}
Name: {{this.name}}
Membership Type: {{this.membershipType}}
Last Attendance Date: {{this.lastAttendanceDate}}
Membership Expiry Days Remaining: {{this.membershipExpiryDaysRemaining}}
---
{{/each}}
{{else}}
No members data provided.
{{/if}}

Please output your analysis and recommendations strictly in JSON format, conforming to the provided output schema. Ensure that only members who meet the "at-risk" criteria are included in the 'recommendations' array. If no members are at risk, return an empty array.
`,
});

const memberEngagementRecommendationsFlow = ai.defineFlow(
  {
    name: 'memberEngagementRecommendationsFlow',
    inputSchema: MemberEngagementRecommendationsInputSchema,
    outputSchema: MemberEngagementRecommendationsOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);
