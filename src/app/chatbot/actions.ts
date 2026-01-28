'use server';

import { tutorChat } from '@/ai/flows/tutor-chat-flow';
import { z } from 'zod';

export type ChatMessage = {
  role: 'user' | 'model';
  content: string;
};

export type ChatState = {
  messages: ChatMessage[];
  subject: string | null;
};

const schema = z.object({
  message: z.string().min(1, 'Message is required.'),
});

const SUBJECT_PROMPT = 'Which subject do you want to chat with me?';

export async function chatAction(
  prevState: ChatState,
  formData: FormData
): Promise<ChatState> {
  const userInput = formData.get('message') as string;

  const validatedFields = schema.safeParse({ message: userInput });
  if (!validatedFields.success) {
    return prevState;
  }

  const userMessage: ChatMessage = {
    role: 'user',
    content: validatedFields.data.message,
  };

  const newMessages = [...prevState.messages, userMessage];

  const historyForAi = prevState.messages.map((msg) => ({
    role: msg.role,
    content: [{ text: msg.content }],
  }));

  try {
    const result = await tutorChat({
      message: validatedFields.data.message,
      history: historyForAi,
      subject: prevState.subject,
    });

    const botResponse: ChatMessage = {
      role: 'model',
      content: result.response,
    };
    
    let newSubject = prevState.subject;
    
    // If we don't have a subject yet, the user's current message becomes the subject.
    if (!prevState.subject) {
        newSubject = userInput;
    }
    
    // If the bot asks for a subject again, it means we've reset.
    if (result.response.trim().includes(SUBJECT_PROMPT)) {
        newSubject = null;
    }

    return {
      messages: [...newMessages, botResponse],
      subject: newSubject,
    };

  } catch (error) {
    console.error('Chatbot action error:', error);
    const errorResponse: ChatMessage = {
      role: 'model',
      content: 'Sorry, I am having trouble connecting. Please try again later.',
    };
    return {
      messages: [...newMessages, errorResponse],
      subject: prevState.subject, // Keep old subject on error
    };
  }
}
