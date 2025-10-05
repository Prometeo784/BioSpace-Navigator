'use server';

/**
 * @fileOverview An AI agent for inferring novel molecular interactions under microgravity conditions.
 * This file defines a Genkit flow that takes omics data and infers potential molecular interactions.
 *
 * @module ai/flows/infer-molecular-interactions
 *
 * @interface InferMolecularInteractionsInput - The input type for the inferMolecularInteractions function.
 * @property {string} omicsData - A CSV string of omics data.
 *
 * @interface InferMolecularInteractionsOutput - The return type for the inferMolecularInteractions function.
 * @property {string} inferredInteractions - A text description of the inferred interactions.
 *
 * @function inferMolecularInteractions - An asynchronous function that takes omics data and returns inferred interactions.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * The Zod schema for the input of the inferMolecularInteractions flow.
 * @property {string} omicsData - Omics data related to organisms in space. Should be a string containing comma-separated values.
 */
const InferMolecularInteractionsInputSchema = z.object({
  omicsData: z
    .string()
    .describe(
      'Omics data related to organisms in space.  Should be a string containing comma separated values, where each row represents a feature (e.g. gene), and each column represents a sample.'
    ),
});
export type InferMolecularInteractionsInput = z.infer<
  typeof InferMolecularInteractionsInputSchema
>;

/**
 * The Zod schema for the output of the inferMolecularInteractions flow.
 * @property {string} inferredInteractions - A description of novel molecular interactions.
 */
const InferMolecularInteractionsOutputSchema = z.object({
  inferredInteractions: z
    .string()
    .describe(
      'Novel molecular interactions that may occur under microgravity conditions, inferred from the input omics data. Provide the output in a clear, concise way, such as a list of interacting molecules and a brief description of their potential interaction.'
    ),
});
export type InferMolecularInteractionsOutput = z.infer<
  typeof InferMolecularInteractionsOutputSchema
>;

/**
 * A wrapper function that executes the inferMolecularInteractionsFlow.
 * This is the primary entry point for inferring molecular interactions from omics data.
 * @param {InferMolecularInteractionsInput} input - The input object containing the omics data.
 * @returns {Promise<InferMolecularInteractionsOutput>} A promise that resolves to the inferred molecular interactions.
 */
export async function inferMolecularInteractions(
  input: InferMolecularInteractionsInput
): Promise<InferMolecularInteractionsOutput> {
  return inferMolecularInteractionsFlow(input);
}

/**
 * The Genkit prompt definition for inferring molecular interactions.
 * It specifies the input and output schemas and the prompt template for the AI model.
 */
const prompt = ai.definePrompt({
  name: 'inferMolecularInteractionsPrompt',
  input: {schema: InferMolecularInteractionsInputSchema},
  output: {schema: InferMolecularInteractionsOutputSchema},
  prompt: `You are a bioinformatician specializing in molecular interactions under microgravity conditions.

You will use the provided omics data to infer novel molecular interactions that may occur under these conditions. Provide the output in a clear, concise way, such as a list of interacting molecules and a brief description of their potential interaction.

Omics Data: {{{omicsData}}}`,
});

/**
 * The Genkit flow for inferring molecular interactions.
 * It takes omics data, calls the AI prompt, and returns the inferred interactions.
 */
const inferMolecularInteractionsFlow = ai.defineFlow(
  {
    name: 'inferMolecularInteractionsFlow',
    inputSchema: InferMolecularInteractionsInputSchema,
    outputSchema: InferMolecularInteractionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
