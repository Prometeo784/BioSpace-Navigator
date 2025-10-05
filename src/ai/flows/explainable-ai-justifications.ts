// This file is machine-generated - edit at your own risk.

'use server';

/**
 * @fileOverview This file contains a Genkit flow that provides scientific justifications for AI-driven inferences and predictions.
 *
 * The flow takes a question and relevant scientific context as input, and generates a scientific justification for the answer using a LLM.
 *
 * @module explainable-ai-justifications
 *
 * @interface ExplainableAIJustificationsInput - The input type for the explainableAIJustifications function.
 * @interface ExplainableAIJustificationsOutput - The output type for the explainableAIJustifications function.
 * @function explainableAIJustifications - A function that takes an ExplainableAIJustificationsInput and returns an ExplainableAIJustificationsOutput.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExplainableAIJustificationsInputSchema = z.object({
  question: z.string().describe('The scientific question to be answered.'),
  context: z.string().describe('Relevant scientific context to provide background information.'),
});
export type ExplainableAIJustificationsInput = z.infer<
  typeof ExplainableAIJustificationsInputSchema
>;

const ExplainableAIJustificationsOutputSchema = z.object({
  justification: z
    .string()
    .describe('A scientific justification for the AI-driven inference or prediction.'),
});
export type ExplainableAIJustificationsOutput = z.infer<
  typeof ExplainableAIJustificationsOutputSchema
>;

/**
 * Provides scientific justifications for AI-driven inferences and predictions.
 * @param input - The input containing the question and context.
 * @returns The scientific justification for the AI's reasoning.
 */
export async function explainableAIJustifications(
  input: ExplainableAIJustificationsInput
): Promise<ExplainableAIJustificationsOutput> {
  return explainableAIJustificationsFlow(input);
}

const explainableAIJustificationsPrompt = ai.definePrompt({
  name: 'explainableAIJustificationsPrompt',
  input: {schema: ExplainableAIJustificationsInputSchema},
  output: {schema: ExplainableAIJustificationsOutputSchema},
  prompt: `You are a scientific expert explaining the reasoning behind an AI's answer.

  Question: {{{question}}}
  Context: {{{context}}}

  Provide a detailed scientific justification for the AI's answer, explaining the underlying biological principles and evidence.
  `,
});

const explainableAIJustificationsFlow = ai.defineFlow(
  {
    name: 'explainableAIJustificationsFlow',
    inputSchema: ExplainableAIJustificationsInputSchema,
    outputSchema: ExplainableAIJustificationsOutputSchema,
  },
  async input => {
    const {output} = await explainableAIJustificationsPrompt(input);
    return output!;
  }
);
