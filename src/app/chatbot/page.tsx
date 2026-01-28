import Chatbot from '@/components/chatbot';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Bot } from 'lucide-react';

export default function ChatbotPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12 lg:py-16">
      <Card className="h-[calc(100vh-12rem)] flex flex-col">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Bot className="w-12 h-12 text-primary" />
          </div>
          <CardTitle className="text-3xl font-headline">
            AI Subject Tutor
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground pt-2">
            Chat with an AI tutor about a subject of your choice.
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1 flex flex-col min-h-0">
          <Chatbot />
        </CardContent>
      </Card>
    </div>
  );
}
