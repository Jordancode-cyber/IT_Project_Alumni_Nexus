import { Alumni, Event } from '../types';

export const mockAlumni: Alumni[] = [
  {
    id: '1',
    name: 'Sarah Johnson',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    title: 'Senior Software Engineer',
    company: 'Google',
    graduationYear: 2015,
    major: 'Computer Science',
    expertise: ['Software Engineering', 'Machine Learning', 'Career Development'],
    bio: 'Passionate about helping students navigate their tech careers. 8 years in the industry with experience at top tech companies.',
    availability: 'Available',
    location: 'San Francisco, CA',
    linkedIn: '#',
    mentoringSince: '2020'
  },
  {
    id: '2',
    name: 'Michael Chen',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    title: 'Product Manager',
    company: 'Microsoft',
    graduationYear: 2014,
    major: 'Business Administration',
    expertise: ['Product Management', 'Strategy', 'Entrepreneurship'],
    bio: 'Former startup founder turned PM. Love sharing insights on product strategy and career transitions.',
    availability: 'Limited',
    location: 'Seattle, WA',
    linkedIn: '#',
    mentoringSince: '2019'
  },
  {
    id: '3',
    name: 'Emily Rodriguez',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    title: 'UX Design Lead',
    company: 'Adobe',
    graduationYear: 2016,
    major: 'Design',
    expertise: ['UX Design', 'Design Thinking', 'Portfolio Building'],
    bio: 'Helping aspiring designers build portfolios and land their dream jobs. Advocate for human-centered design.',
    availability: 'Available',
    location: 'New York, NY',
    linkedIn: '#',
    mentoringSince: '2021'
  },
  {
    id: '4',
    name: 'James Wilson',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    title: 'Data Science Manager',
    company: 'Amazon',
    graduationYear: 2013,
    major: 'Statistics',
    expertise: ['Data Science', 'Analytics', 'Research'],
    bio: 'Data enthusiast with a passion for teaching. Mentored 50+ students in their data science journey.',
    availability: 'Available',
    location: 'Austin, TX',
    linkedIn: '#',
    mentoringSince: '2018'
  },
  {
    id: '5',
    name: 'Priya Patel',
    avatar: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    title: 'Marketing Director',
    company: 'Netflix',
    graduationYear: 2012,
    major: 'Marketing',
    expertise: ['Digital Marketing', 'Brand Strategy', 'Content Marketing'],
    bio: 'Marketing strategist helping students understand the evolving digital landscape and build personal brands.',
    availability: 'Limited',
    location: 'Los Angeles, CA',
    linkedIn: '#',
    mentoringSince: '2019'
  },
  {
    id: '6',
    name: 'David Kim',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    title: 'Financial Analyst',
    company: 'Goldman Sachs',
    graduationYear: 2017,
    major: 'Finance',
    expertise: ['Finance', 'Investment Banking', 'Career Planning'],
    bio: 'Breaking down the finance industry for students. Focused on demystifying investment banking careers.',
    availability: 'Busy',
    location: 'New York, NY',
    linkedIn: '#',
    mentoringSince: '2022'
  },
  {
    id: '7',
    name: 'Lisa Anderson',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    title: 'Healthcare Consultant',
    company: 'McKinsey & Company',
    graduationYear: 2015,
    major: 'Public Health',
    expertise: ['Healthcare', 'Consulting', 'Public Policy'],
    bio: 'Consulting professional dedicated to helping students enter the healthcare and consulting space.',
    availability: 'Available',
    location: 'Boston, MA',
    linkedIn: '#',
    mentoringSince: '2020'
  },
  {
    id: '8',
    name: 'Robert Taylor',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    title: 'Cybersecurity Specialist',
    company: 'Cisco',
    graduationYear: 2014,
    major: 'Computer Science',
    expertise: ['Cybersecurity', 'Network Security', 'Technical Skills'],
    bio: 'Cybersecurity expert helping students break into this critical field. Focused on practical skills development.',
    availability: 'Available',
    location: 'San Jose, CA',
    linkedIn: '#',
    mentoringSince: '2021'
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Resume Building Workshop',
    date: '2025-10-15',
    type: 'workshop',
    attendees: 45,
    maxAttendees: 50
  },
  {
    id: '2',
    title: 'Tech Industry Networking Night',
    date: '2025-10-20',
    type: 'networking',
    attendees: 120,
    maxAttendees: 150
  },
  {
    id: '3',
    title: 'Career Transition Stories',
    date: '2025-10-25',
    type: 'webinar',
    attendees: 200
  },
  {
    id: '4',
    title: 'Interview Prep Bootcamp',
    date: '2025-11-01',
    type: 'workshop',
    attendees: 30,
    maxAttendees: 40
  }
];
