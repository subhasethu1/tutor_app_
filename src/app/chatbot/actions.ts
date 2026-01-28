'use server';

import { tutorChat } from '@/ai/flows/tutor-chat-flow';
import { z } from 'zod';

export type ChatMessage = {
  role: 'user' | 'model';
  content: string;
};

// Internal message type for passing to the AI, includes system role
type AIMessage = {
    role: 'user' | 'model' | 'system';
    content: { text: string }[];
};


export type ChatState = {
  messages: ChatMessage[];
  subject: string | null;
};

const schema = z.object({
  message: z.string().min(1, 'Message is required.'),
});

const SUBJECT_PROMPT = 'Which subject do you want to chat with me?';
const STOP_COMMANDS = /^(stop|end|exit|change subject)$/i;

export async function chatAction(
  prevState: ChatState,
  formData: FormData
): Promise<ChatState> {
  const userInput = formData.get('message') as string;

  const validatedFields = schema.safeParse({ message: userInput });
  if (!validatedFields.success) {
    return prevState;
  }
  const userMessageContent = validatedFields.data.message;

  const userMessage: ChatMessage = {
    role: 'user',
    content: userMessageContent,
  };

  const newMessages = [...prevState.messages, userMessage];

  // Handle subject selection
  if (!prevState.subject) {
    const botResponse: ChatMessage = {
        role: 'model',
        content: `Great! I'll help you with ${userMessageContent}. What would you like to know?`
    };
    if(prevState.messages.length === 0) {
        return {
            messages: [ { role: 'model', content: SUBJECT_PROMPT } ],
            subject: null
        }
    }
    
    return {
        messages: [...newMessages, botResponse],
        subject: userMessageContent,
    };
  }

  if (STOP_COMMANDS.test(userMessageContent.trim())) {
      const botResponse: ChatMessage = {
        role: 'model',
        content: SUBJECT_PROMPT,
      };
      return {
        messages: [...newMessages, botResponse],
        subject: null, // Reset subject
      };
  }


  // If we have a subject, construct the call to the AI
  try {
    const systemPrompt = `You are an AI Tutor and an expert in ${prevState.subject}. Your goal is to help the user learn. All your responses must be strictly related to ${prevState.subject}. If the user asks about anything else, you must politely decline and remind them you are focused on ${prevState.subject}. If the user asks for a quiz on a topic, generate a short 3-5 question multiple-choice quiz.`;
    
    // Construct the full history for the AI, including the system prompt and the latest user message.
    const historyForAi: AIMessage[] = [
        { role: 'system', content: [{ text: systemPrompt }] },
        // Map all previous messages from the state
        ...prevState.messages.map((msg) => ({
            role: msg.role,
            content: [{ text: msg.content }],
        })),
        // Add the current user message to the end of the history
        { role: 'user', content: [{ text: userMessageContent }] }
    ];

    const result = await tutorChat({
      history: historyForAi,
    });

    const botResponse: ChatMessage = {
      role: 'model',
      content: result.response,
    };

    return {
      messages: [...newMessages, botResponse],
      subject: prevState.subject,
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
