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

// This input now only cares about the conversation history and the new message.
// The system prompt will be added by the calling action.
const TutorChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model', 'system']),
    content: z.array(z.object({ text: z.string() })),
  })),
  message: z.string(),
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
    const { history, message } = input;
    
    // Construct the messages array for the AI.
    // The history is expected to already contain the system prompt from the action.
    const messages: Message[] = [
        ...(history as Message[]),
        { role: 'user', content: [{ text: message }] },
    ];
    
    // Call the AI model directly with the constructed messages.
    const response = await ai.generate({
        model: ai.model,
        messages: messages,
    });
    
    return {
      response: response.text,
    };
  }
);
