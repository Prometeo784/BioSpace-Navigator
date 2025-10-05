'use server';

/**
 * @fileOverview An AI agent for inferring novel molecular interactions under microgravity conditions.
 *
 * - inferMolecularInteractions - A function that handles the inference of molecular interactions.
 * - InferMolecularInteractionsInput - The input type for the inferMolecularInteractions function.
 * - InferMolecularInteractionsOutput - The return type for the inferMolecularInteractions function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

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

export async function inferMolecularInteractions(
  input: InferMolecularInteractionsInput
): Promise<InferMolecularInteractionsOutput> {
  return inferMolecularInteractionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'inferMolecularInteractionsPrompt',
  input: {schema: InferMolecularInteractionsInputSchema},
  output: {schema: InferMolecularInteractionsOutputSchema},
  prompt: `You are a bioinformatician specializing in molecular interactions under microgravity conditions.

You will use the provided omics data to infer novel molecular interactions that may occur under these conditions. Provide the output in a clear, concise way, such as a list of interacting molecules and a brief description of their potential interaction.

Omics Data: {{{omicsData}}}`,
});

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
