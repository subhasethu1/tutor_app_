'use client';

import { useActionState } from 'react';
import { useFormStatus } from 'react-dom';
import { summarizeSessionAction } from '@/app/summarize-session/actions';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Loader2, Sparkles, CheckCircle } from 'lucide-react';

const initialState = {
  summary: '',
  actionItems: '',
  message: '',
  errors: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Sparkles className="mr-2 h-4 w-4" />
          Generate Summary
        </>
      )}
    </Button>
  );
}

export default function SummarizeSessionForm() {
  const [state, formAction] = useActionState(summarizeSessionAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      if (state.message.includes('successfully')) {
        toast({
          title: 'Success',
          description: state.message,
        });
      } else if (state.message) {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      }
    }
  }, [state.message, toast]);

  return (
    <div className="space-y-6">
      <form action={formAction} className="space-y-4">
        <div>
          <Label htmlFor="sessionDescription" className="font-bold text-lg">
            Session Description
          </Label>
          <Textarea
            id="sessionDescription"
            name="sessionDescription"
            placeholder="Describe the topics covered, student's progress, and any key discussion points..."
            rows={8}
            className="mt-2"
            required
          />
          {state.errors?.sessionDescription && (
            <p className="text-sm font-medium text-destructive mt-1">
              {state.errors.sessionDescription[0]}
            </p>
          )}
        </div>
        <SubmitButton />
      </form>

      {state.summary && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 font-headline">
              <CheckCircle className="h-6 w-6 text-primary" />
              Generated Summary & Action Items
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg">Session Summary</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {state.summary}
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg">Action Items</h3>
              <p className="text-muted-foreground whitespace-pre-wrap">
                {state.actionItems}
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
