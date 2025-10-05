'use server';

/**
 * @fileOverview A Genkit flow for simulating space missions and generating synthetic data.
 * This file defines the logic for simulating missions based on specified parameters and
 * returning generated data.
 *
 * @module ai/flows/simulate-mission
 *
 * @interface SimulateMissionInput - The input type for the simulateMission function.
 * @property {('plant-cultivation' | 'microbiome-monitoring')} missionType - The type of mission to simulate.
 * @property {('mars' | 'iss' | 'moon')} location - The location of the mission.
 * @property {number} durationDays - The duration of the mission in days.
 * @property {string[]} variables - Environmental variables to simulate.
 *
 * @interface SimulateMissionOutput - The return type for the simulateMission function.
 * @property {string} simulationId - A unique identifier for the simulation.
 * @property {string} status - The final status of the simulation.
 * @property {string} summary - A summary of the simulation outcome.
 * @property {string} syntheticData - The generated data in CSV format.
 *
 * @function simulateMission - An asynchronous function that runs the mission simulation.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * The Zod schema for the input of the simulateMission flow.
 */
const SimulateMissionInputSchema = z.object({
  missionType: z.enum(['plant-cultivation', 'microbiome-monitoring']),
  location: z.enum(['mars', 'iss', 'moon']),
  durationDays: z.number().int().positive(),
  variables: z.array(z.string()).describe("Environmental variables to simulate, e.g., ['radiation', 'temperature', 'connectivity']"),
});
export type SimulateMissionInput = z.infer<typeof SimulateMissionInputSchema>;

/**
 * The Zod schema for the output of the simulateMission flow.
 */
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

/**
 * A wrapper function that executes the simulateMissionFlow.
 * This is the main entry point for running a mission simulation.
 * @param {SimulateMissionInput} input - The parameters for the mission simulation.
 * @returns {Promise<SimulateMissionOutput>} A promise that resolves to the simulation results.
 */
export async function simulateMission(
  input: SimulateMissionInput
): Promise<SimulateMissionOutput> {
  return simulateMissionFlow(input);
}

/**
 * The Genkit prompt definition for the mission simulation.
 * It defines the input, output, and the prompt template for the AI model.
 */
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

/**
 * The Genkit flow for simulating a space mission.
 * It takes mission parameters, calls the AI model via the prompt, and returns the generated synthetic data and summary.
 */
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
