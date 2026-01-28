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
    
    // Construct the system prompt based on whether a subject has been chosen.
    const systemPrompt = subject
      ? `You are an AI Tutor and an expert in ${subject}. Your goal is to help the user learn.
         - All your responses must be strictly related to ${subject}.
         - If the user asks about anything else, you must politely decline and remind them you are focused on ${subject}. Say: "I am helping you with ${subject}. Please ask questions related to this subject, or say 'change subject' to pick a new topic."
         - If the user asks for a quiz on a topic, generate a short 3-5 question multiple-choice quiz. After they answer, provide the correct answers and explanations.
         - If the user says "change subject", "stop", or "exit", you must respond by asking: "Which subject do you want to chat with me?"`
      : `You are an AI Tutor. Before you can help, you need to know what subject the user is interested in.
         - You MUST start the conversation by asking: "Which subject do you want to chat with me?"
         - Do not answer any other questions until the user provides a subject.`;
    
    const messages: Message[] = [
        // The system prompt is the first message.
        { role: 'system', content: [{ text: systemPrompt }]},
        // The rest of the conversation history follows.
        ...(history as Message[]),
        // The user's latest message is last.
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
