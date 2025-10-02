'use server';

/**
 * @fileOverview Generates a headline summarizing the reforestation impact analysis, customized with the client's mission.
 *
 * - generateReforestationHeadline - A function that generates the reforestation headline.
 * - GenerateReforestationHeadlineInput - The input type for the generateReforestationHeadline function.
 * - GenerateReforestationHeadlineOutput - The return type for the generateReforestationHeadline function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateReforestationHeadlineInputSchema = z.object({
  totalCost: z.number().describe('The total cost of the reforestation project.'),
  potentialCO2Impact: z.number().describe('The potential CO2 impact of the reforestation project in tons.'),
  optimizedAreas: z.number().describe('The number of optimized areas in the reforestation project.'),
  efficiency: z.number().describe('The efficiency of the reforestation project as a percentage.'),
  clientMission: z.string().describe('The mission statement of the client.'),
});
export type GenerateReforestationHeadlineInput = z.infer<typeof GenerateReforestationHeadlineInputSchema>;

const GenerateReforestationHeadlineOutputSchema = z.object({
  headline: z.string().describe('The generated headline summarizing the reforestation impact analysis.'),
});
export type GenerateReforestationHeadlineOutput = z.infer<typeof GenerateReforestationHeadlineOutputSchema>;

export async function generateReforestationHeadline(input: GenerateReforestationHeadlineInput): Promise<GenerateReforestationHeadlineOutput> {
  return generateReforestationHeadlineFlow(input);
}

const headlinePrompt = ai.definePrompt({
  name: 'headlinePrompt',
  input: {schema: GenerateReforestationHeadlineInputSchema},
  output: {schema: GenerateReforestationHeadlineOutputSchema},
  prompt: `Generate a concise and impactful headline summarizing the results of a reforestation project. Incorporate the following metrics:\n\nTotal Cost: {{{totalCost}}}\nPotential CO2 Impact: {{{potentialCO2Impact}}} tons\nOptimized Areas: {{{optimizedAreas}}}\nEfficiency: {{{efficiency}}}%\n\nAlso, consider the client's mission: {{{clientMission}}}. Tailor the headline to resonate with their goals and values. Focus on creating a headline that highlights the project's value and impact, while being suitable for external communication.`,
});

const generateReforestationHeadlineFlow = ai.defineFlow(
  {
    name: 'generateReforestationHeadlineFlow',
    inputSchema: GenerateReforestationHeadlineInputSchema,
    outputSchema: GenerateReforestationHeadlineOutputSchema,
  },
  async input => {
    const {output} = await headlinePrompt(input);
    return output!;
  }
);
