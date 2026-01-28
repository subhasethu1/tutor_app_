export type Review = {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
  avatarUrl: string;
};

export type Qualification = {
  degree: string;
  institution: string;
};

export type Tutor = {
  id: string;
  name: string;
  headline: string;
  subjects: string[];
  rating: number;
  reviewsCount: number;
  hourlyRate: number;
  bio: string;
  qualifications: Qualification[];
  profilePicUrlId: string;
  galleryUrlIds: string[];
  reviews: Review[];
  availability: string[];
};

export type UserProfile = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  isTutor: boolean;
  profilePicture?: string;
};
