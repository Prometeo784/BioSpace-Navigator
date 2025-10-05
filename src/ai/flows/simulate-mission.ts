'use server';

/**
 * @fileOverview A Genkit flow for simulating space missions and generating synthetic data.
 *
 * - simulateMission - A function that runs the mission simulation.
 * - SimulateMissionInput - The input type for the simulateMission function.
 * - SimulateMissionOutput - The return type for the simulateMission function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SimulateMissionInputSchema = z.object({
  missionType: z.enum(['plant-cultivation', 'microbiome-monitoring']),
  location: z.enum(['mars', 'iss', 'moon']),
  durationDays: z.number().int().positive(),
  variables: z.array(z.string()).describe("Environmental variables to simulate, e.g., ['radiation', 'temperature', 'connectivity']"),
});
export type SimulateMissionInput = z.infer<typeof SimulateMissionInputSchema>;

const SimulateMissionOutputSchema = z.object({
  simulationId: z.string().describe('A unique identifier for the simulation run.'),
  status: z.string().describe('The final status of the simulation.'),
  summary: z.string().describe('A brief summary of the simulation outcome.'),
  syntheticData: z
    .string()
    .describe(
      'Generated synthetic data in CSV format, representing the outcome of the simulation over the specified duration.'
    ),
});
export type SimulateMissionOutput = z.infer<typeof SimulateMissionOutputSchema>;

export async function simulateMission(
  input: SimulateMissionInput
): Promise<SimulateMissionOutput> {
  return simulateMissionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'simulateMissionPrompt',
  input: {schema: SimulateMissionInputSchema},
  output: {schema: SimulateMissionOutputSchema},
  prompt: `You are a space mission simulation engine. Your task is to generate synthetic biological and environmental data based on the provided mission parameters.

  Mission Parameters:
  - Type: {{{missionType}}}
  - Location: {{{location}}}
  - Duration: {{{durationDays}}} days
  - Simulated Variables: {{{jsonStringify variables}}}

  Generate a realistic simulation summary and a CSV string for 'syntheticData'. The CSV should include a 'Day' column and columns for each of the simulated variables, plus relevant biological data points. For example, for 'plant-cultivation', you could include 'plantHeight_cm' and 'chlorophyll_level'. For 'microbiome-monitoring', you could include 'bacterialDiversity_index' and 'lactobacillus_cfu'.

  The data should reflect plausible trends and fluctuations based on the mission type and location.
  Provide a unique simulationId in the format 'SIM-XXXXXX'.
  `,
});

const simulateMissionFlow = ai.defineFlow(
  {
    name: 'simulateMissionFlow',
    inputSchema: SimulateMissionInputSchema,
    outputSchema: SimulateMissionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
