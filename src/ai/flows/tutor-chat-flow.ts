'use server';
/**
 * @fileOverview A simple chatbot flow.
 *
 * - tutorChat - A function that handles the chatbot conversation.
 * - TutorChatInput - The input type for the tutorChat function.
 * - TutorChatOutput - The return type for the tutorChat function.
 */

import {ai} from '@/ai/genkit';
import {type Message} from 'genkit/generate';
import {z} from 'zod';

// This input now only cares about the conversation history.
// The system prompt and latest user message will be added by the calling action.
const TutorChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model', 'system']),
    content: z.array(z.object({ text: z.string() })),
  })),
});
export type TutorChatInput = z.infer<typeof TutorChatInputSchema>;

export type TutorChatOutput = {
  response: string;
};

export async function tutorChat(input: TutorChatInput): Promise<TutorChatOutput> {
  return tutorChatFlow(input);
}

const tutorChatFlow = ai.defineFlow(
  {
    name: 'tutorChatFlow',
    inputSchema: TutorChatInputSchema,
    outputSchema: z.object({ response: z.string() }),
  },
  async (input) => {
    const { history } = input;

    // Call the AI model directly with the constructed messages.
    // The history is expected to be fully formed by the action.
    const response = await ai.generate({
        model: ai.model,
        messages: history as Message[],
    });
    
    return {
      response: response.text,
    };
  }
);
