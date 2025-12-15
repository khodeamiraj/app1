'use server';

/**
 * @fileOverview An AI agent that identifies auto parts from an image and suggests similar parts or repair tools.
 *
 * - identifyPartByImage - A function that handles the part identification process.
 * - IdentifyPartByImageInput - The input type for the identifyPartByImage function.
 * - IdentifyPartByImageOutput - The return type for the identifyPartByImage function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyPartByImageInputSchema = z.object({
  photoDataUri: z
    .string()
    .describe(
      'A photo of an auto part, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' /* HTML-escaped: ' */
    ),
});
export type IdentifyPartByImageInput = z.infer<typeof IdentifyPartByImageInputSchema>;

const IdentifyPartByImageOutputSchema = z.object({
  identification: z.object({
    partName: z.string().describe('The identified name of the part.'),
    confidence: z.number().describe('The confidence level of the identification (0-1).'),
  }),
  suggestions: z.object({
    similarParts: z.array(z.string()).describe('An array of similar parts.'),
    repairTools: z.array(z.string()).describe('An array of suggested repair tools.'),
  }),
  qualityAssessment: z
    .string()
    .describe(
      'An assessment of the part quality based on the image, including potential damage.'
    ),
});
export type IdentifyPartByImageOutput = z.infer<typeof IdentifyPartByImageOutputSchema>;

export async function identifyPartByImage(
  input: IdentifyPartByImageInput
): Promise<IdentifyPartByImageOutput> {
  return identifyPartByImageFlow(input);
}

const identifyPartByImagePrompt = ai.definePrompt({
  name: 'identifyPartByImagePrompt',
  input: {schema: IdentifyPartByImageInputSchema},
  output: {schema: IdentifyPartByImageOutputSchema},
  prompt: `You are an expert auto part identifier.

You will be given an image of an auto part, and you will identify the part, suggest similar parts, and suggest tools for repair.  You will also assess the quality of the part based on the image.

Analyze the following image:
{{media url=photoDataUri}}
`,
});

const identifyPartByImageFlow = ai.defineFlow(
  {
    name: 'identifyPartByImageFlow',
    inputSchema: IdentifyPartByImageInputSchema,
    outputSchema: IdentifyPartByImageOutputSchema,
  },
  async input => {
    const {output} = await identifyPartByImagePrompt(input);
    return output!;
  }
);
