'use server';

import { summarizeSession } from '@/ai/flows/automated-session-summarization';
import { z } from 'zod';

const schema = z.object({
  sessionDescription: z.string().min(1, 'Session description is required.'),
});

type FormState = {
  summary: string;
  actionItems: string;
  message: string;
  errors?: {
    sessionDescription?: string[];
  };
};

export async function summarizeSessionAction(
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  const validatedFields = schema.safeParse({
    sessionDescription: formData.get('sessionDescription'),
  });

  if (!validatedFields.success) {
    return {
      summary: '',
      actionItems: '',
      message: 'Validation failed.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }
  
  try {
    const result = await summarizeSession({ 
      sessionDescription: validatedFields.data.sessionDescription 
    });
    
    return {
      summary: result.summary,
      actionItems: result.actionItems,
      message: 'Summary generated successfully.',
    };
  } catch (error) {
    return {
      summary: '',
      actionItems: '',
      message: 'An error occurred while generating the summary.',
    };
  }
}
