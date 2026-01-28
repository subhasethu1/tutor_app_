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

  // Handle subject selection and stop commands
  if (!prevState.subject) {
    // The user's message IS the new subject
    const botResponse: ChatMessage = {
        role: 'model',
        content: `Great! I'll help you with ${userMessageContent}. What would you like to know?`
    };
    // The first message from the bot now asks for the subject. We also need to add it to the history.
    const initialBotMessage: ChatMessage = {
        role: 'model',
        content: SUBJECT_PROMPT
    };
    
    // If the history is empty, it's a new chat, so ask for a subject.
    if(prevState.messages.length === 0) {
        return {
            messages: [initialBotMessage],
            subject: null
        }
    }
    
    return {
        messages: [...newMessages, botResponse],
        subject: userMessageContent,
    };
  }

  if (STOP_COMMANDS.test(userMessageContent.trim())) {
      // User wants to change subject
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
    
    // Start the history with the system prompt, then add previous messages.
    const historyForAi: AIMessage[] = [
        { role: 'system', content: [{ text: systemPrompt }] },
        ...prevState.messages.map((msg) => ({
            role: msg.role,
            content: [{ text: msg.content }],
        }))
    ];

    const result = await tutorChat({
      message: userMessageContent,
      history: historyForAi,
    });

    const botResponse: ChatMessage = {
      role: 'model',
      content: result.response,
    };
    
    let newSubject = prevState.subject;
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
