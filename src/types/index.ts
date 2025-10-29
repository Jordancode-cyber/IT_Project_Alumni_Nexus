export interface Alumni {
  id: string;
  name: string;
  avatar: string;
  title: string;
  company: string;
  graduationYear: number;
  major: string;
  expertise: string[];
  bio: string;
  availability: 'Available' | 'Limited' | 'Busy';
  location: string;
  linkedIn?: string;
  mentoringSince?: string;
}

export interface Student {
  id: string;
  name: string;
  avatar: string;
  major: string;
  year: number;
  interests: string[];
}

export interface MentorshipRequest {
  id: string;
  studentId: string;
  alumniId: string;
  status: 'pending' | 'accepted' | 'active' | 'completed';
  message: string;
  requestedAt: string;
  nextMeeting?: string;
}

export interface Event {
  id: string;
  title: string;
  date: string;
  type: 'workshop' | 'networking' | 'webinar';
  attendees: number;
  maxAttendees?: number;
}
