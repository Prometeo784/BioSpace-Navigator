'use server';

/**
 * @fileOverview Augments scientific understanding using Retrieval Augmented Generation (RAG) with BioGPT.
 * This file defines a Genkit flow that takes a scientific question and uses an AI model
 * to generate an evidence-based answer.
 *
 * @module ai/flows/augment-scientific-understanding
 *
 * @interface AugmentScientificUnderstandingInput - The input type for the augmentScientificUnderstanding function.
 * @property {string} question - The scientific question to be answered.
 *
 * @interface AugmentScientificUnderstandingOutput - The return type for the augmentScientificUnderstanding function.
 * @property {string} answer - The evidence-based scientific answer to the question.
 *
 * @function augmentScientificUnderstanding - An asynchronous function that takes a question and returns an evidence-based scientific answer.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * The Zod schema for the input of the augmentScientificUnderstanding flow.
 * @property {string} question - The scientific question to be answered.
 */
const AugmentScientificUnderstandingInputSchema = z.object({
  question: z.string().describe('The scientific question to be answered.'),
});
export type AugmentScientificUnderstandingInput = z.infer<typeof AugmentScientificUnderstandingInputSchema>;

/**
 * The Zod schema for the output of the augmentScientificUnderstanding flow.
 * @property {string} answer - The evidence-based scientific answer to the question.
 */
const AugmentScientificUnderstandingOutputSchema = z.object({
  answer: z.string().describe('The evidence-based scientific answer to the question.'),
});
export type AugmentScientificUnderstandingOutput = z.infer<typeof AugmentScientificUnderstandingOutputSchema>;

/**
 * A wrapper function that executes the augmentScientificUnderstandingFlow.
 * This function serves as the main entry point for this module.
 * @param {AugmentScientificUnderstandingInput} input - The input object containing the scientific question.
 * @returns {Promise<AugmentScientificUnderstandingOutput>} A promise that resolves to the AI-generated answer.
 */
export async function augmentScientificUnderstanding(input: AugmentScientificUnderstandingInput): Promise<AugmentScientificUnderstandingOutput> {
  return augmentScientificUnderstandingFlow(input);
}

/**
 * The Genkit prompt definition for augmenting scientific understanding.
 * It defines the input and output schemas and the prompt template for the AI model.
 */
const augmentScientificUnderstandingPrompt = ai.definePrompt({
  name: 'augmentScientificUnderstandingPrompt',
  input: {schema: AugmentScientificUnderstandingInputSchema},
  output: {schema: AugmentScientificUnderstandingOutputSchema},
  prompt: `Answer the following scientific question using your knowledge and available data:\n\nQuestion: {{{question}}}`,
});

/**
 * The Genkit flow for augmenting scientific understanding.
 * It takes a question, calls the AI prompt, and returns the generated answer.
 */
const augmentScientificUnderstandingFlow = ai.defineFlow({
    name: 'augmentScientificUnderstandingFlow',
    inputSchema: AugmentScientificUnderstandingInputSchema,
    outputSchema: AugmentScientificUnderstandingOutputSchema,
  },
  async input => {
    const {output} = await augmentScientificUnderstandingPrompt(input);
    return output!;
  }
);
