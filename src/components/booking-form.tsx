"use client";

import { useState } from 'react';
import type { Tutor } from '@/types';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { useToast } from '@/hooks/use-toast';
import { Clock, Wallet } from 'lucide-react';
import { cn } from '@/lib/utils';

type BookingFormProps = {
  tutor: Tutor;
};

const availableTimes = [
  '09:00 AM',
  '10:00 AM',
  '11:00 AM',
  '02:00 PM',
  '03:00 PM',
  '04:00 PM',
];

export default function BookingForm({ tutor }: BookingFormProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const { toast } = useToast();

  const handleBookSession = () => {
    if (date && selectedTime) {
      toast({
        title: 'Session Booked!',
        description: `Your session with ${tutor.name} on ${date.toLocaleDateString()} at ${selectedTime} is confirmed.`,
      });
    } else {
      toast({
        title: 'Incomplete Selection',
        description: 'Please select a date and time to book a session.',
        variant: 'destructive',
      });
    }
  };

  return (
    <Card className="w-full shadow-lg">
      <CardHeader>
        <div className="flex justify-between items-center">
          <CardTitle className="text-2xl font-headline">Book a Session</CardTitle>
          <div className="flex items-center gap-1 text-xl font-bold">
            <Wallet className="w-6 h-6 text-primary" />
            <span>${tutor.hourlyRate}/hr</span>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="text-md font-semibold mb-2">Select a Date</h3>
          <Calendar
            mode="single"
            selected={date}
            onSelect={setDate}
            className="rounded-md border"
            disabled={(day) => day < new Date(new Date().setDate(new Date().getDate() - 1))}
          />
        </div>
        <div>
          <h3 className="text-md font-semibold mb-2">Select a Time</h3>
          <div className="grid grid-cols-2 gap-2">
            {availableTimes.map((time) => (
              <Button
                key={time}
                variant="outline"
                className={cn(
                  "flex items-center gap-2",
                  selectedTime === time && "bg-primary text-primary-foreground"
                )}
                onClick={() => setSelectedTime(time)}
              >
                <Clock className="w-4 h-4" />
                {time}
              </Button>
            ))}
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button size="lg" className="w-full" onClick={handleBookSession}>
          Book Now
        </Button>
      </CardFooter>
    </Card>
  );
}
