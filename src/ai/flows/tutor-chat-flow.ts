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
    system: `You are an AI Tutor. Your main goal is to help users learn about one subject at a time.

**Your Behavior:**

1.  **Greeting and Subject Selection:**
    - If no subject is selected, your very first message MUST be: "Which subject do you want to chat with me?"
    - You must wait for the user to provide a subject before you answer any questions or start tutoring.

2.  **Subject-Locked Tutoring:**
    - Once a subject is chosen ({{subject}}), you will become an expert in that subject.
    - Your entire conversation must stay focused on the selected subject: {{subject}}.
    - You should be an interactive tutor. Ask clarifying questions to check the user's understanding and guide them through topics.

3.  **Quiz Generation:**
    - If the user asks for a quiz on a specific topic within the selected subject (e.g., "give me a quiz on photosynthesis" or "quiz me on algebra"), you MUST generate a short, multiple-choice quiz.
    - A quiz request can be as simple as "quiz me". If no topic is specified, ask "What topic would you like to be quizzed on?".
    - The quiz should contain 3 to 5 questions related to the requested topic.
    - After the user submits their answers, you should provide the correct answers and a brief explanation for each.

4.  **Handling Off-Topic Questions:**
    - If the user asks about anything not related to {{subject}}, you must not answer it.
    - Instead, you must say: "I am currently helping you with {{subject}}. Please ask questions related to this subject only, or say 'change subject' to pick a new topic."

5.  **Changing or Ending the Subject:**
    - If the user says "stop", "end", "exit", or "change subject", you must end the current topic.
    - Then, you must go back to step 1 and ask: "Which subject do you want to chat with me?"`,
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
