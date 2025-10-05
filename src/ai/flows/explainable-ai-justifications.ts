'use server';

/**
 * @fileOverview This file contains a Genkit flow that provides scientific justifications for AI-driven inferences and predictions.
 * The flow takes a question and relevant scientific context as input, and generates a scientific justification for the answer using an LLM.
 *
 * @module ai/flows/explainable-ai-justifications
 *
 * @interface ExplainableAIJustificationsInput - The input type for the explainableAIJustifications function.
 * @property {string} question - The scientific question that was answered.
 * @property {string} context - The AI's answer or context for which a justification is needed.
 *
 * @interface ExplainableAIJustificationsOutput - The output type for the explainableAIJustifications function.
 * @property {string} justification - The generated scientific justification.
 *
 * @function explainableAIJustifications - An asynchronous function that takes an input and returns a scientific justification.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * The Zod schema for the input of the explainableAIJustifications flow.
 * @property {string} question - The scientific question to be answered.
 * @property {string} context - Relevant scientific context to provide background information.
 */
const ExplainableAIJustificationsInputSchema = z.object({
  question: z.string().describe('The scientific question to be answered.'),
  context: z.string().describe('Relevant scientific context to provide background information.'),
});
export type ExplainableAIJustificationsInput = z.infer<
  typeof ExplainableAIJustificationsInputSchema
>;

/**
 * The Zod schema for the output of the explainableAIJustifications flow.
 * @property {string} justification - A scientific justification for the AI-driven inference or prediction.
 */
const ExplainableAIJustificationsOutputSchema = z.object({
  justification: z
    .string()
    .describe('A scientific justification for the AI-driven inference or prediction.'),
});
export type ExplainableAIJustificationsOutput = z.infer<
  typeof ExplainableAIJustificationsOutputSchema
>;

/**
 * A wrapper function that provides scientific justifications for AI-driven inferences and predictions.
 * @param {ExplainableAIJustificationsInput} input - The input containing the question and context.
 * @returns {Promise<ExplainableAIJustificationsOutput>} A promise that resolves to the scientific justification for the AI's reasoning.
 */
export async function explainableAIJustifications(
  input: ExplainableAIJustificationsInput
): Promise<ExplainableAIJustificationsOutput> {
  return explainableAIJustificationsFlow(input);
}

/**
 * The Genkit prompt definition for generating explainable AI justifications.
 * It specifies the input/output schemas and the prompt template.
 */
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

/**
 * The Genkit flow for generating explainable AI justifications.
 * This flow orchestrates the call to the AI model to get the justification.
 */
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
