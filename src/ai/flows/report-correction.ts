// This file holds the Genkit flow for reporting corrections to member risk data.

'use server';

/**
 * @fileOverview Allows users to report corrections to a member's risk data and submit evidence.
 *
 * @function reportCorrection - Handles the process of reporting corrections.
 * @typedef {ReportCorrectionInput} ReportCorrectionInput - The input type for the reportCorrection function.
 * @typedef {ReportCorrectionOutput} ReportCorrectionOutput - The return type for the reportCorrection function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ReportCorrectionInputSchema = z.object({
  memberId: z.string().describe('The ID of the DPR member.'),
  correctionText: z.string().describe('The correction text provided by the user.'),
  evidenceDataUri: z.string().describe("Evidence supporting the correction, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."),
});

export type ReportCorrectionInput = z.infer<typeof ReportCorrectionInputSchema>;

const ReportCorrectionOutputSchema = z.object({
  success: z.boolean().describe('Indicates whether the correction report was successfully submitted.'),
  message: z.string().describe('A message indicating the status of the correction report.'),
});

export type ReportCorrectionOutput = z.infer<typeof ReportCorrectionOutputSchema>;

export async function reportCorrection(input: ReportCorrectionInput): Promise<ReportCorrectionOutput> {
  return reportCorrectionFlow(input);
}

const reportCorrectionPrompt = ai.definePrompt({
  name: 'reportCorrectionPrompt',
  input: {schema: ReportCorrectionInputSchema},
  output: {schema: ReportCorrectionOutputSchema},
  prompt: `You are an AI assistant that processes correction reports for DPR member data.

  A user has submitted a correction for member ID: {{{memberId}}}.
  The correction text is: {{{correctionText}}}.
  Supporting evidence is attached: {{media url=evidenceDataUri}}

  Determine if the report was successfully submitted and return a success boolean. Return a message to confirm.
  Respond in JSON format.
  `,
});

const reportCorrectionFlow = ai.defineFlow(
  {
    name: 'reportCorrectionFlow',
    inputSchema: ReportCorrectionInputSchema,
    outputSchema: ReportCorrectionOutputSchema,
  },
  async input => {
    const {output} = await reportCorrectionPrompt(input);
    return output!;
  }
);
