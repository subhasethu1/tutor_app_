"use client";

import { useState, useMemo } from 'react';
import type { Tutor } from '@/types';
import TutorCard from './tutor-card';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { allSubjects, allAvailabilities } from '@/lib/data';
import { Search } from 'lucide-react';

type TutorListProps = {
  tutors: Tutor[];
};

export default function TutorList({ tutors }: TutorListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [subject, setSubject] = useState('all');
  const [availability, setAvailability] = useState('all');

  const filteredTutors = useMemo(() => {
    return tutors.filter((tutor) => {
      const searchTermLower = searchTerm.toLowerCase();
      const matchesSearch =
        tutor.name.toLowerCase().includes(searchTermLower) ||
        tutor.headline.toLowerCase().includes(searchTermLower) ||
        tutor.bio.toLowerCase().includes(searchTermLower);

      const matchesSubject =
        subject === 'all' || tutor.subjects.includes(subject);
      
      const matchesAvailability =
        availability === 'all' || tutor.availability.includes(availability);

      return matchesSearch && matchesSubject && matchesAvailability;
    });
  }, [tutors, searchTerm, subject, availability]);

  return (
    <div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 p-6 bg-card rounded-lg shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search by name or keyword..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by subject" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Subjects</SelectItem>
            {allSubjects.map((s) => (
              <SelectItem key={s} value={s}>
                {s}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={availability} onValueChange={setAvailability}>
          <SelectTrigger>
            <SelectValue placeholder="Filter by availability" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Availabilities</SelectItem>
            {allAvailabilities.map((a) => (
              <SelectItem key={a} value={a}>
                {a}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {filteredTutors.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTutors.map((tutor) => (
            <TutorCard key={tutor.id} tutor={tutor} />
          ))}
        </div>
      ) : (
        <div className="text-center py-16 text-muted-foreground">
          <p className="text-lg">No tutors found matching your criteria.</p>
          <p>Try adjusting your search or filters.</p>
        </div>
      )}
    </div>
  );
}
