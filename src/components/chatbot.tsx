'use client';

import { useActionState, useEffect, useRef, useState } from 'react';
import {
  chatAction,
  type ChatState,
  type ChatMessage,
} from '@/app/chatbot/actions';
import { useFormStatus } from 'react-dom';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Bot, Loader2, Send, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Skeleton } from './ui/skeleton';

const initialState: ChatState = {
  messages: [
    {
      role: 'model',
      content: 'Which subject do you want to chat with me?',
    },
  ],
  subject: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" size="icon" disabled={pending}>
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Send className="h-5 w-5" />
      )}
      <span className="sr-only">Send message</span>
    </Button>
  );
}

function ChatMessageDisplay({ message }: { message: ChatMessage }) {
  const isModel = message.role === 'model';
  return (
    <div className={cn('flex items-start gap-4', isModel ? '' : 'justify-end')}>
      {isModel && (
        <Avatar className="h-8 w-8 border">
          <AvatarFallback>
            <Bot className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
      <div
        className={cn(
          'max-w-sm md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl',
          isModel
            ? 'bg-muted rounded-bl-none'
            : 'bg-primary text-primary-foreground rounded-br-none'
        )}
      >
        <p className="text-sm whitespace-pre-wrap">{message.content}</p>
      </div>
      {!isModel && (
        <Avatar className="h-8 w-8 border">
          <AvatarFallback>
            <User className="h-5 w-5" />
          </AvatarFallback>
        </Avatar>
      )}
    </div>
  );
}

function ChatbotSkeleton() {
  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-4">
        <div className="space-y-6">
          <ChatMessageDisplay message={initialState.messages[0]} />
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <div className="flex items-center gap-2">
          <Skeleton className="h-10 flex-1" />
          <Skeleton className="h-10 w-10" />
        </div>
      </div>
    </div>
  );
}

export default function Chatbot() {
  const [state, formAction] = useActionState(chatAction, initialState);
  const formRef = useRef<HTMLFormElement>(null);
  const scrollViewportRef = useRef<HTMLDivElement>(null);
  const [hasMounted, setHasMounted] = useState(false);

  useEffect(() => {
    setHasMounted(true);
  }, []);

  useEffect(() => {
    if (hasMounted && scrollViewportRef.current) {
      scrollViewportRef.current.scrollTo({
        top: scrollViewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [state.messages, hasMounted]);

  if (!hasMounted) {
    return <ChatbotSkeleton />;
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1 p-4" viewportRef={scrollViewportRef}>
        <div className="space-y-6">
          {state.messages.map((message, index) => (
            <ChatMessageDisplay key={index} message={message} />
          ))}
        </div>
      </ScrollArea>
      <div className="p-4 border-t">
        <form
          ref={formRef}
          action={(formData) => {
            if (formData.get('message')) {
              formAction(formData);
              formRef.current?.reset();
            }
          }}
          className="flex items-center gap-2"
        >
          <Input
            name="message"
            placeholder={
              state.subject
                ? `Ask about ${state.subject}...`
                : 'Type a subject...'
            }
            className="flex-1"
            autoComplete="off"
            required
          />
          <SubmitButton />
        </form>
      </div>
    </div>
  );
}
