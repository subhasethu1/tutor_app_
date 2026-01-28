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

    // Separate the system prompt from the rest of the history.
    // The Gemini API prefers the system prompt to be passed in a separate parameter.
    const systemPrompt = history.find(h => h.role === 'system')?.content[0]?.text;
    const messages = history.filter(h => h.role !== 'system');

    // Call the AI model with the separated system prompt and message history.
    const response = await ai.generate({
        model: ai.model,
        system: systemPrompt,
        messages: messages as Message[],
    });
    
    return {
      response: response.text,
    };
  }
);
