import type { Tutor } from '@/types';

export const tutors: Tutor[] = [
  {
    id: '1',
    name: 'Jane Doe',
    headline: 'Experienced Math and Physics Tutor for High School and College',
    subjects: ['Mathematics', 'Physics', 'Calculus'],
    rating: 4.9,
    reviewsCount: 120,
    hourlyRate: 50,
    bio: "With over 10 years of experience, I specialize in making complex concepts in math and physics understandable and accessible. My goal is to build a strong foundation and foster a love for these subjects. I hold a Master's degree in Physics and have successfully helped hundreds of students improve their grades and confidence.",
    qualifications: [
      { degree: 'M.S. in Physics', institution: 'Stanford University' },
      { degree: 'B.S. in Mathematics', institution: 'UC Berkeley' },
    ],
    profilePicUrlId: 'tutor-1-profile',
    galleryUrlIds: ['tutor-1-gallery-1', 'tutor-1-gallery-2'],
    reviews: [
      {
        id: 'r1',
        studentName: 'Alex Johnson',
        rating: 5,
        comment:
          'Jane is an amazing tutor! She explains everything so clearly and has been a huge help for my calculus class.',
        date: '2024-05-15',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026704d',
      },
      {
        id: 'r2',
        studentName: 'Samantha Lee',
        rating: 5,
        comment:
          'Physics finally makes sense thanks to Jane. Her patience and teaching style are top-notch.',
        date: '2024-04-22',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026705d',
      },
    ],
    availability: ['Weekdays', 'Evenings'],
  },
  {
    id: '2',
    name: 'John Smith',
    headline: 'Certified Chemistry and Biology Expert',
    subjects: ['Chemistry', 'Biology', 'Organic Chemistry'],
    rating: 4.8,
    reviewsCount: 85,
    hourlyRate: 45,
    bio: 'I am a passionate educator with a PhD in Chemistry. I enjoy breaking down difficult topics in chemistry and biology into manageable parts. My sessions are interactive and tailored to each student\'s learning pace. Let\'s conquer science together!',
    qualifications: [
      { degree: 'Ph.D. in Chemistry', institution: 'MIT' },
      { degree: 'B.S. in Biology', institution: 'Johns Hopkins University' },
    ],
    profilePicUrlId: 'tutor-2-profile',
    galleryUrlIds: ['tutor-2-gallery-1', 'tutor-2-gallery-2'],
    reviews: [
      {
        id: 'r3',
        studentName: 'Michael Brown',
        rating: 5,
        comment:
          'John helped me ace my organic chemistry exam. Highly recommended!',
        date: '2024-05-20',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026706d',
      },
      {
        id: 'r4',
        studentName: 'Jessica Williams',
        rating: 4,
        comment:
          'Great tutor for biology. My understanding of genetics has improved a lot.',
        date: '2024-03-18',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026707d',
      },
    ],
    availability: ['Weekends', 'Afternoons'],
  },
  {
    id: '3',
    name: 'Emily White',
    headline: 'Dedicated English and History Tutor',
    subjects: ['English', 'Literature', 'History', 'Writing'],
    rating: 5.0,
    reviewsCount: 95,
    hourlyRate: 40,
    bio: 'As a literature enthusiast, I aim to inspire students with the power of words and stories. I specialize in essay writing, literary analysis, and preparing students for history exams. My approach is to foster critical thinking and effective communication skills.',
    qualifications: [
      { degree: 'M.A. in English Literature', institution: 'Columbia University' },
      { degree: 'B.A. in History', institution: 'Yale University' },
    ],
    profilePicUrlId: 'tutor-3-profile',
    galleryUrlIds: ['tutor-3-gallery-1', 'tutor-3-gallery-2'],
    reviews: [
      {
        id: 'r5',
        studentName: 'Chris Green',
        rating: 5,
        comment:
          'Emily is the best writing tutor I\'ve ever had. My essays have improved dramatically.',
        date: '2024-05-01',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026708d',
      },
    ],
    availability: ['Weekdays', 'Mornings'],
  },
  {
    id: '4',
    name: 'Michael Brown',
    headline: 'Computer Science & Programming Tutor for All Levels',
    subjects: ['Computer Science', 'Python', 'JavaScript', 'Java'],
    rating: 4.9,
    reviewsCount: 150,
    hourlyRate: 60,
    bio: 'I am a software engineer with a passion for teaching. I can help with everything from introductory programming concepts to advanced algorithms. I focus on hands-on coding and real-world problem-solving to prepare students for academic and career success in tech.',
    qualifications: [
      { degree: 'M.S. in Computer Science', institution: 'Carnegie Mellon University' },
      { degree: 'B.S. in Computer Science', institution: 'University of Illinois' },
    ],
    profilePicUrlId: 'tutor-4-profile',
    galleryUrlIds: ['tutor-4-gallery-1', 'tutor-4-gallery-2'],
    reviews: [
      {
        id: 'r6',
        studentName: 'David Wilson',
        rating: 5,
        comment:
          'Michael\'s expertise in Python is incredible. He helped me build a solid project for my portfolio.',
        date: '2024-05-18',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026709d',
      },
       {
        id: 'r7',
        studentName: 'Linda Davis',
        rating: 5,
        comment: 'He makes complex data structures seem easy. Fantastic tutor!',
        date: '2024-04-30',
        avatarUrl: 'https://i.pravatar.cc/150?u=a042581f4e29026710d',
      },
    ],
    availability: ['Evenings', 'Weekends'],
  },
];

export const allSubjects = [...new Set(tutors.flatMap(t => t.subjects))].sort();
export const allAvailabilities = [...new Set(tutors.flatMap(t => t.availability))].sort();
