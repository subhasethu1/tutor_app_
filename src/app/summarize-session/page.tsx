import SummarizeSessionForm from '@/components/summarize-session-form';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Sparkles } from 'lucide-react';

export default function SummarizeSessionPage() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 md:py-12 lg:py-16">
      <Card>
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
            <Sparkles className="w-12 h-12 text-accent" />
          </div>
          <CardTitle className="text-3xl font-headline">
            Automated Session Summary
          </CardTitle>
          <CardDescription className="text-lg text-muted-foreground pt-2">
            Enter the details of your tutoring session below, and our AI will
            generate a concise summary and a list of action items for the
            student.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <SummarizeSessionForm />
        </CardContent>
      </Card>
    </div>
  );
}
