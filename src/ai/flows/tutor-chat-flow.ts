'use server';
/**
 * @fileOverview A subject-locked tutor chatbot flow.
 *
 * - tutorChat - A function that handles the chatbot conversation.
 * - TutorChatInput - The input type for the tutorChat function.
 * - TutorChatOutput - The return type for the tutorChat function.
 */

import {ai} from '@/ai/genkit';
import {type Message} from 'genkit/generate';
import {z} from 'genkit';

const TutorChatInputSchema = z.object({
  history: z.array(z.object({
    role: z.enum(['user', 'model']),
    content: z.array(z.object({ text: z.string() })),
  })),
  message: z.string(),
  subject: z.string().nullable(),
});
export type TutorChatInput = z.infer<typeof TutorChatInputSchema>;

export type TutorChatOutput = {
  response: string;
};

// Define the prompt using Genkit's definePrompt for better structure
const tutorChatPrompt = ai.definePrompt(
  {
    name: 'tutorChatPrompt',
    // Define input schema for the prompt itself
    input: { schema: z.object({ subject: z.string().nullable() }) },
    // System prompt with a Handlebars template
    system: `You are an AI Tutor.
- If no subject is set ({{subject}} is null), you MUST ask: "Which subject do you want to chat with me?". Do not answer any other questions.
- Once a subject is chosen (e.g., {{subject}}), you must act as an expert tutor for that subject.
- All your responses must be strictly related to {{subject}}. If the user asks about anything else, you must say: "I am helping you with {{subject}}. Please ask questions related to this subject, or say 'change subject' to pick a new topic."
- If the user asks for a quiz on a topic, generate a short 3-5 question multiple-choice quiz. After they answer, provide the correct answers and explanations.
- If the user says "change subject", "stop", or "exit", you must respond by asking: "Which subject do you want to chat with me?"`,
    // Use the model configured in genkit.ts
    model: ai.model, 
  },
);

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
    const { history, message, subject } = input;
    
    // Create messages for the generation call
    const messages: Message[] = [
        ...(history as Message[]),
        { role: 'user', content: [{ text: message }] },
    ];
    
    // Call the defined prompt with the subject and messages
    const response = await tutorChatPrompt({ subject: subject }, { messages });
    
    return {
      response: response.text,
    };
  }
);
