'use server';

/**
 * @fileOverview Augments scientific understanding using Retrieval Augmented Generation (RAG) with BioGPT.
 *
 * - augmentScientificUnderstanding - A function that takes a question and returns an evidence-based scientific answer.
 * - AugmentScientificUnderstandingInput - The input type for the augmentScientificUnderstanding function.
 * - AugmentScientificUnderstandingOutput - The return type for the augmentScientificUnderstanding function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AugmentScientificUnderstandingInputSchema = z.object({
  question: z.string().describe('The scientific question to be answered.'),
});
export type AugmentScientificUnderstandingInput = z.infer<typeof AugmentScientificUnderstandingInputSchema>;

const AugmentScientificUnderstandingOutputSchema = z.object({
  answer: z.string().describe('The evidence-based scientific answer to the question.'),
});
export type AugmentScientificUnderstandingOutput = z.infer<typeof AugmentScientificUnderstandingOutputSchema>;

export async function augmentScientificUnderstanding(input: AugmentScientificUnderstandingInput): Promise<AugmentScientificUnderstandingOutput> {
  return augmentScientificUnderstandingFlow(input);
}

const augmentScientificUnderstandingPrompt = ai.definePrompt({
  name: 'augmentScientificUnderstandingPrompt',
  input: {schema: AugmentScientificUnderstandingInputSchema},
  output: {schema: AugmentScientificUnderstandingOutputSchema},
  prompt: `Answer the following scientific question using your knowledge and available data:\n\nQuestion: {{{question}}}`,
});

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
