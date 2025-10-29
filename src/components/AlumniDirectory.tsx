import { useState, useEffect } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetDescription } from './ui/sheet';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { Search, Filter, X, Loader2, Calendar, MapPin, Users } from 'lucide-react';
import { Alumni } from '../types';
import { apiRequest } from '../utils/supabase/client';
import { mockAlumni } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AlumniDirectoryProps {
  onConnectRequest: (alumni: Alumni) => void;
}

interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  attendees: number;
}

const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'Career Development Workshop',
    date: '2025-11-05',
    time: '2:00 PM',
    location: 'Main Hall, UCU',
    attendees: 45
  },
  {
    id: '2',
    title: 'Alumni Networking Night',
    date: '2025-11-12',
    time: '6:00 PM',
    location: 'Alumni Center',
    attendees: 120
  },
  {
    id: '3',
    title: 'Tech Industry Panel',
    date: '2025-11-18',
    time: '3:00 PM',
    location: 'Conference Room A',
    attendees: 60
  },
  {
    id: '4',
    title: 'Mentorship Kickoff Event',
    date: '2025-11-25',
    time: '4:00 PM',
    location: 'Student Center',
    attendees: 80
  }
];

export function AlumniDirectory({ onConnectRequest }: AlumniDirectoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMajor, setSelectedMajor] = useState<string>('all');
  const [selectedAvailability, setSelectedAvailability] = useState<string>('all');
  const [selectedExpertise, setSelectedExpertise] = useState<string[]>([]);
  const [alumniList, setAlumniList] = useState<Alumni[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  // Fetch alumni from backend
  useEffect(() => {
    const fetchAlumni = async () => {
      try {
        const { alumni } = await apiRequest('/alumni');
        setAlumniList(alumni || mockAlumni);
      } catch (error) {
        console.error('Error fetching alumni:', error);
        // Fallback to mock data
        setAlumniList(mockAlumni);
      } finally {
        setLoading(false);
      }
    };

    fetchAlumni();
  }, []);

  // Extract unique values for filters
  const majors = Array.from(new Set(alumniList.map(a => a.major)));
  const allExpertise = Array.from(new Set(alumniList.flatMap(a => a.expertise)));

  const toggleExpertise = (expertise: string) => {
    setSelectedExpertise(prev =>
      prev.includes(expertise)
        ? prev.filter(e => e !== expertise)
        : [...prev, expertise]
    );
  };

  // Filter alumni
  const filteredAlumni = alumniList.filter(alumni => {
    const matchesSearch = 
      alumni.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumni.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumni.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
      alumni.expertise.some(e => e.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesMajor = selectedMajor === 'all' || alumni.major === selectedMajor;
    const matchesAvailability = selectedAvailability === 'all' || alumni.availability === selectedAvailability;
    const matchesExpertise = selectedExpertise.length === 0 || 
      selectedExpertise.some(e => alumni.expertise.includes(e));

    return matchesSearch && matchesMajor && matchesAvailability && matchesExpertise;
  });

  const clearFilters = () => {
    setSearchTerm('');
    setSelectedMajor('all');
    setSelectedAvailability('all');
    setSelectedExpertise([]);
  };

  const hasActiveFilters = searchTerm || selectedMajor !== 'all' || 
    selectedAvailability !== 'all' || selectedExpertise.length > 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <div className="px-4 py-6 space-y-6">
        {/* Header with Events */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-xl">Mentors</h1>
            <p className="text-xs text-gray-600 mt-1">
              {filteredAlumni.length} mentors available
            </p>
          </div>

          {/* Events Sheet */}
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm" className="gap-2">
                <Calendar className="w-4 h-4" />
                Events
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-full sm:max-w-md overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Upcoming Alumni Events</SheetTitle>
                <SheetDescription>
                  Join these events hosted by the Alumni Association
                </SheetDescription>
              </SheetHeader>
              <div className="mt-6 space-y-4">
                {upcomingEvents.map((event) => (
                  <Card key={event.id} className="overflow-hidden">
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-base mb-2">{event.title}</h3>
                      <div className="space-y-2 text-sm text-gray-600">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(event.date).toLocaleDateString('en-US', { 
                            month: 'long', 
                            day: 'numeric', 
                            year: 'numeric' 
                          })}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="w-4 h-4 flex items-center justify-center">🕐</span>
                          <span>{event.time}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" />
                          <span>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" />
                          <span>{event.attendees} attending</span>
                        </div>
                      </div>
                      <Button className="w-full mt-3" size="sm">
                        Register
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
          <Input
            placeholder="Search mentors..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10 bg-white"
          />
        </div>

        {/* Filters Row */}
        <div className="flex gap-2 overflow-x-auto pb-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2 shrink-0"
          >
            <Filter className="w-4 h-4" />
            Filters
          </Button>
          
          {hasActiveFilters && (
            <Button
              variant="outline"
              size="sm"
              onClick={clearFilters}
              className="gap-2 shrink-0"
            >
              <X className="w-4 h-4" />
              Clear
            </Button>
          )}

          {selectedExpertise.map(exp => (
            <Badge
              key={exp}
              variant="secondary"
              className="gap-1 shrink-0"
            >
              {exp}
              <X
                className="w-3 h-3 cursor-pointer"
                onClick={() => toggleExpertise(exp)}
              />
            </Badge>
          ))}
        </div>

        {/* Collapsible Filters */}
        {showFilters && (
          <Card className="bg-white">
            <CardContent className="pt-4 space-y-3">
              <Select value={selectedMajor} onValueChange={setSelectedMajor}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Major" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Majors</SelectItem>
                  {majors.map(major => (
                    <SelectItem key={major} value={major}>{major}</SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={selectedAvailability} onValueChange={setSelectedAvailability}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Availability" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Availability</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Limited">Limited</SelectItem>
                  <SelectItem value="Unavailable">Unavailable</SelectItem>
                </SelectContent>
              </Select>

              <div>
                <p className="text-sm mb-2">Expertise</p>
                <div className="flex flex-wrap gap-2">
                  {allExpertise.slice(0, 8).map(exp => (
                    <Badge
                      key={exp}
                      variant={selectedExpertise.includes(exp) ? "default" : "outline"}
                      className="cursor-pointer"
                      onClick={() => toggleExpertise(exp)}
                    >
                      {exp}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {loading && (
          <div className="flex justify-center items-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-gray-400" />
          </div>
        )}

        {/* 2-Column Mentor Grid */}
        {!loading && (
          <div className="grid grid-cols-2 gap-3 pb-6">
            {filteredAlumni.map((alumni) => (
              <Card 
                key={alumni.id} 
                className="bg-white shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] rounded-[5px] overflow-hidden"
                onClick={() => onConnectRequest(alumni)}
              >
                <CardContent className="p-3 space-y-2">
                  {/* Profile Image */}
                  <div className="w-full aspect-square bg-gray-200 rounded overflow-hidden">
                    <ImageWithFallback
                      src={alumni.image}
                      alt={alumni.name}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Mentor Title */}
                  <h3 className="font-semibold text-[20px] text-[#1e1e1e] leading-[1.2] tracking-[-0.4px]">
                    {alumni.name}
                  </h3>

                  {/* Bio Label */}
                  <p className="text-[14px] text-[#1e1e1e]">Bio:</p>

                  {/* Bio Text */}
                  <p className="text-[11px] text-black leading-[14px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                    {alumni.bio || `Hello, my name is ${alumni.name}. I work as ${alumni.title} at ${alumni.company}. ${alumni.expertise.slice(0, 2).join(', ')}.`}
                  </p>

                  {/* Availability Badge */}
                  <Badge 
                    variant={alumni.availability === 'Available' ? 'default' : 'secondary'}
                    className="text-[10px] mt-2"
                  >
                    {alumni.availability}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {!loading && filteredAlumni.length === 0 && (
          <Card className="bg-white">
            <CardContent className="py-12 text-center">
              <p className="text-gray-600">No mentors found matching your criteria.</p>
              {hasActiveFilters && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={clearFilters}
                  className="mt-4"
                >
                  Clear Filters
                </Button>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
