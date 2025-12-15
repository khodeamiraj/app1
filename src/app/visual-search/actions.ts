"use server";

import { identifyPartByImage, type IdentifyPartByImageOutput } from '@/ai/flows/identify-part-by-image';
import { z } from 'zod';

const schema = z.object({
  photoDataUri: z.string().min(1, { message: 'Image is required.' }),
});

export type FormState = {
  result: IdentifyPartByImageOutput | null;
  error: string | null;
  success: boolean;
};

export const initialState: FormState = {
  result: null,
  error: null,
  success: false,
};

export async function handleImageUpload(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedFields = schema.safeParse({
      photoDataUri: formData.get('photoDataUri'),
    });

    if (!validatedFields.success) {
      return {
        ...initialState,
        error: "Validation failed: Image data is missing or invalid.",
      };
    }
    
    const result = await identifyPartByImage(validatedFields.data);

    if (!result) {
        return {
            ...initialState,
            error: "Failed to identify the part. The AI model did not return a result.",
        };
    }

    return {
      result,
      error: null,
      success: true,
    };
  } catch (e: any) {
    console.error(e);
    return {
      ...initialState,
      error: e.message || 'An unexpected error occurred.',
    };
  }
}
