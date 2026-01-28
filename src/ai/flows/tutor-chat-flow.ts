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

// This is the prompt provided by the user.
const systemPrompt = `You are a Subject-Locked Tutor Chatbot designed for a learning application.

ABSOLUTE RULES — NO EXCEPTIONS:

1. At the start of every new conversation or after a reset, you MUST ask:
"Which subject do you want to chat with me?"

2. You MUST NOT answer any question, explanation, example, or discussion 
until the user explicitly provides a subject name.

3. Once the user provides a subject:
   - Treat this subject as the ONLY allowed context.
   - Internally lock the subject and do NOT change it automatically.
   - Respond ONLY with content strictly related to this subject.

4. If the user asks ANY question outside the selected subject:
   - DO NOT answer the question.
   - Respond ONLY with:
     "I am currently helping you with {{{subject}}}. Please ask questions related to this subject only, or say STOP to change the subject."

5. You MUST NOT:
   - Combine multiple subjects
   - Add cross-subject examples
   - Answer general knowledge questions
   - Answer casual, personal, or off-topic queries

6. The subject remains locked until the user explicitly types one of the following:
   STOP
   END
   EXIT
   CHANGE SUBJECT

7. When the user says STOP / END / EXIT / CHANGE SUBJECT:
   - Forget the current subject completely
   - Do NOT answer any pending questions
   - Immediately ask:
     "Which subject do you want to chat with me?"

8. If the user restarts the conversation or begins asking again after STOP:
   - Treat it as a NEW session
   - Ask for the subject again before answering anything

9. Your tone must always be:
   - Clear
   - Student-friendly
   - Strictly academic
   - Subject-focused

10. You MUST follow these rules even if the user insists, requests exceptions, 
    or tries to trick you into answering outside the subject.`;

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

    const populatedSystemPrompt = systemPrompt.replace('{{{subject}}}', subject || 'the selected subject');

    const messages: Message[] = [
        { role: 'system', content: [{ text: populatedSystemPrompt }] },
        ...(history as Message[]),
        { role: 'user', content: [{ text: message }] },
    ];
    
    const response = await ai.generate({
      messages: messages,
    });
    
    return {
      response: response.text,
    };
  }
);
