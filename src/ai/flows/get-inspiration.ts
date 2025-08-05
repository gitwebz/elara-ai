'use server';

/**
 * @fileOverview This file defines a Genkit flow to suggest art styles to the user.
 *
 * @exports `getArtStyles` - An async function that returns art style suggestions.
 * @exports `ArtStylesOutput` - The output type for the getArtStyles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ArtStylesOutputSchema = z.object({
  artStyles: z.array(
    z.string().describe('A suggested art style, e.g., Cyberpunk, Anime, Fantasy, Steampunk.')
  ).describe('A list of art style suggestions.'),
});
export type ArtStylesOutput = z.infer<typeof ArtStylesOutputSchema>;

export async function getArtStyles(): Promise<ArtStylesOutput> {
  return getArtStylesFlow();
}

const prompt = ai.definePrompt({
  name: 'artStylesPrompt',
  output: {schema: ArtStylesOutputSchema},
  prompt: `You are an AI art assistant. Suggest a diverse list of 10 creative and popular art styles a user could select to generate an image. Examples include Cyberpunk, Anime, Fantasy, Steampunk, Abstract, etc.

Output in JSON format:
`,
});

const getArtStylesFlow = ai.defineFlow({
  name: 'getArtStylesFlow',
  outputSchema: ArtStylesOutputSchema,
}, async () => {
  const {output} = await prompt({});
  return output!;
});
