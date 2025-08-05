'use server';

/**
 * @fileOverview An AI agent for generating interior designs based on user input for the Elara Interior AI project.
 *
 * - generateInteriorDesign - A function that generates a new room design.
 * - GenerateInteriorDesignInput - The input type for the generateInteriorDesign function.
 * - GenerateInteriorDesignOutput - The return type for the generateInteriorDesign function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateInteriorDesignInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of the room, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.'
    ),
  roomType: z.string().describe('The type of room (e.g., Living Room, Kitchen).'),
  designStyle: z.string().describe('The desired design style (e.g., Modern, Minimalist).'),
  userPrompt: z.string().optional().describe('The user\'s specific prompt for additional details.'),
});
export type GenerateInteriorDesignInput = z.infer<typeof GenerateInteriorDesignInputSchema>;

const GenerateInteriorDesignOutputSchema = z.object({
  generatedPhotoDataUri: z
    .string()
    .describe('The AI-generated interior design image as a data URI.'),
});
export type GenerateInteriorDesignOutput = z.infer<typeof GenerateInteriorDesignOutputSchema>;

export async function generateInteriorDesign(
  input: GenerateInteriorDesignInput
): Promise<GenerateInteriorDesignOutput> {
  return generateInteriorDesignFlow(input);
}

const generateInteriorDesignFlow = ai.defineFlow(
  {
    name: 'generateInteriorDesignFlow',
    inputSchema: GenerateInteriorDesignInputSchema,
    outputSchema: GenerateInteriorDesignOutputSchema,
  },
  async input => {
    let promptText =
      'You are an expert interior designer creating a photorealistic rendering of a redesigned room. ' +
      'The final image must be a high-quality, professional photograph of the described space. ' +
      'The new design should be a creative interpretation based on the original photo and the user\'s requirements, maintaining the original room\'s core structure (windows, doors) unless specified otherwise.\n\n' +
      `Primary Goal: Redesign the provided room image.\n` +
      `- Room Type: ${input.roomType}\n` +
      `- Core Design Style: ${input.designStyle}\n`;

    if (input.roomType === 'Wedding Room') {
      promptText +=
        '- Specific Theme: This is a wedding room for a Pakistani "barat" night. ' +
        'The design must be luxurious and festive. The bed should be the central focus, heavily decorated with an abundance of fresh flowers, particularly red roses, jasmine, and marigolds. ' +
        'Incorporate elegant drapery, soft lighting, and traditional cultural elements tastefully. The overall mood should be romantic and celebratory.\n';
    }

    if (input.userPrompt) {
      promptText += `- Additional User Instructions: "${input.userPrompt}"\n`;
    }

    promptText +=
      '\nInstructions: Analyze the user\'s uploaded photo for layout and lighting. ' +
      'Apply the specified design style and instructions to generate a new, beautiful, and realistic image of the redesigned room.';
    
    const {media} = await ai.generate({
      model: 'googleai/gemini-2.0-flash-preview-image-generation',
      prompt: [
        {media: {url: input.photoDataUri}},
        {text: promptText},
      ],
      config: {
        responseModalities: ['TEXT', 'IMAGE'],
        safetySettings: [
            {
              category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
              threshold: 'BLOCK_NONE',
            },
        ]
      },
    });
    return {generatedPhotoDataUri: media.url!};
  }
);
