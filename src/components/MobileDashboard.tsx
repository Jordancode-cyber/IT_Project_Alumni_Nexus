import { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Users, 
  Calendar as CalendarIcon, 
  Clock, 
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  Plus
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { apiRequest } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';
import { createClient } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface MobileDashboardProps {
  onNavigate: (page: string) => void;
}

interface Mentorship {
  id: string;
  alumniId: string;
  alumniName: string;
  status: string;
  requestDate: string;
  message?: string;
}

interface Session {
  id: string;
  mentorshipId: string;
  date: string;
  time: string;
  topic: string;
  meetingLink?: string;
}

export function MobileDashboard({ onNavigate }: MobileDashboardProps) {
  const { user } = useAuth();
  const [mentorships, setMentorships] = useState<Mentorship[]>([]);
  const [sessions, setSessions] = useState<Session[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(19);
  const [calendarExpanded, setCalendarExpanded] = useState(true);

  useEffect(() => {
    if (user) {
      fetchData();
    }
  }, [user]);

  const fetchData = async () => {
    try {
      setLoading(true);
      
      // Get the current session to get access token
      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );
      
      const { data: { session } } = await supabase.auth.getSession();
      const accessToken = session?.access_token;

      if (!accessToken) {
        console.log('No access token available, using demo data');
        setLoading(false);
        return;
      }

      try {
        const [mentorshipsData, sessionsData] = await Promise.all([
          apiRequest('/mentorships', {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }).catch(() => ({ mentorships: [] })),
          apiRequest('/sessions', {
            headers: {
              'Authorization': `Bearer ${accessToken}`
            }
          }).catch(() => ({ sessions: [] }))
        ]);

        setMentorships(mentorshipsData.mentorships || []);
        setSessions(sessionsData.sessions || []);
      } catch (error) {
        console.log('Using demo data due to API error:', error);
      }
    } catch (error) {
      console.log('Error in fetchData:', error);
    } finally {
      setLoading(false);
    }
  };

  const activeMentorships = mentorships.filter(m => m.status === 'active');
  const pendingRequests = mentorships.filter(m => m.status === 'pending');
  const completedMentorships = mentorships.filter(m => m.status === 'completed');
  const upcomingSessions = sessions.filter(s => new Date(s.date) >= new Date());

  // Demo data for display when no real data
  const activeMentorshipsDemo = activeMentorships.length > 0 ? activeMentorships : [
    { id: '1', alumniId: '1', alumniName: 'Sarah Johnson', status: 'active', requestDate: new Date().toISOString() },
    { id: '2', alumniId: '2', alumniName: 'Michael Chen', status: 'active', requestDate: new Date().toISOString() }
  ];

  const upcomingSessionsDemo = upcomingSessions.length > 0 ? upcomingSessions : [
    { 
      id: '1', 
      mentorshipId: '1', 
      date: new Date(Date.now() + 86400000).toISOString(), 
      time: '2:00 PM', 
      topic: 'Career Planning Session',
      meetingLink: 'https://meet.google.com/abc-defg-hij'
    }
  ];

  const displayActiveMentorships = user ? activeMentorships : activeMentorshipsDemo;
  const displayUpcomingSessions = user ? upcomingSessions : upcomingSessionsDemo;
  const displayStats = {
    active: user ? activeMentorships.length : 2,
    sessions: user ? upcomingSessions.length : 1,
    pending: user ? pendingRequests.length : 1,
    completed: user ? completedMentorships.length : 3
  };

  // Calendar logic
  const monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
  
  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();
  
  const weeks: (number | null)[][] = [];
  let currentWeek: (number | null)[] = Array(firstDayOfMonth).fill(null);
  
  for (let day = 1; day <= daysInMonth; day++) {
    currentWeek.push(day);
    if (currentWeek.length === 7) {
      weeks.push(currentWeek);
      currentWeek = [];
    }
  }
  if (currentWeek.length > 0) {
    while (currentWeek.length < 7) {
      currentWeek.push(null);
    }
    weeks.push(currentWeek);
  }

  const changeMonth = (offset: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + offset);
    setCurrentDate(newDate);
  };

  const stats = [
    { label: 'Active', value: displayStats.active, icon: Users, color: 'text-blue-600' },
    { label: 'Sessions', value: displayStats.sessions, icon: CalendarIcon, color: 'text-green-600' },
    { label: 'Pending', value: displayStats.pending, icon: Clock, color: 'text-yellow-600' },
    { label: 'Done', value: displayStats.completed, icon: CheckCircle, color: 'text-purple-600' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="px-4 py-6 space-y-6">
        {/* Description */}
        <div className="text-center px-4">
          <p className="text-sm text-gray-600 leading-relaxed">
            Join our mentorship platform connecting students with successful alumni. 
            Get personalized guidance, career insights, and build meaningful connections 
            that shape your future.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 justify-center px-4">
          <Button 
            className="bg-[#4285f4] hover:bg-[#3367d6] text-white rounded-full px-6 h-10"
            onClick={() => onNavigate('directory')}
          >
            Pair mentor
          </Button>
          <Button 
            className="bg-[#4285f4] hover:bg-[#3367d6] text-white rounded-full px-6 h-10"
            onClick={() => toast.info('Assessment feature coming soon!')}
          >
            Assess students
          </Button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 gap-3 px-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} className="bg-white">
                <CardContent className="pt-4 pb-3">
                  <div className="flex flex-col gap-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">{stat.label}</span>
                      <Icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <p className="text-2xl">{stat.value}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Calendar Section */}
        <div className="px-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-base">Calendar</h2>
              <button 
                onClick={() => setCalendarExpanded(!calendarExpanded)}
                className="p-1 hover:bg-gray-100 rounded transition-transform duration-200"
                style={{ transform: calendarExpanded ? 'rotate(0deg)' : 'rotate(-90deg)' }}
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>
            <button 
              className="text-xs text-gray-600 hover:text-gray-900"
              onClick={() => onNavigate('calendar')}
            >
              Add new event/item
            </button>
          </div>

          {calendarExpanded && (
            <Card className="shadow-lg">
              <CardContent className="p-6">
                {/* Month Navigation */}
                <div className="flex items-center justify-between mb-6">
                  <button 
                    onClick={() => changeMonth(-1)}
                    className="w-4 h-4 flex items-center justify-center hover:bg-gray-100 rounded"
                  >
                    <ChevronLeft className="w-4 h-4 text-gray-400" />
                  </button>
                  <p className="text-sm text-gray-600">
                    {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
                  </p>
                  <button 
                    onClick={() => changeMonth(1)}
                    className="w-4 h-4 flex items-center justify-center hover:bg-gray-100 rounded"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-400" />
                  </button>
                </div>

                {/* Day Headers */}
                <div className="grid grid-cols-7 gap-2 mb-2">
                  {['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'].map((day) => (
                    <div key={day} className="text-center">
                      <span className="text-[10px] text-gray-400 tracking-wider">
                        {day}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Calendar Grid */}
                <div className="space-y-2">
                  {weeks.map((week, weekIndex) => (
                    <div key={weekIndex} className="grid grid-cols-7 gap-2">
                      {week.map((day, dayIndex) => (
                        <div key={dayIndex} className="flex justify-center">
                          {day ? (
                            <button
                              onClick={() => setSelectedDate(day)}
                              className={`w-[30px] h-[30px] flex items-center justify-center rounded-full text-base transition-colors ${
                                day === selectedDate
                                  ? 'bg-[#f04d23] text-white'
                                  : 'text-gray-700 hover:bg-gray-100'
                              }`}
                            >
                              {day}
                            </button>
                          ) : (
                            <div className="w-[30px] h-[30px]" />
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Upcoming Sessions */}
        {displayUpcomingSessions.length > 0 && (
          <div className="px-4">
            <h3 className="text-sm mb-3">Upcoming Sessions</h3>
            <div className="space-y-2">
              {displayUpcomingSessions.slice(0, 3).map((session) => (
                <Card key={session.id}>
                  <CardContent className="p-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <p className="text-sm">{session.topic}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          {new Date(session.date).toLocaleDateString()} at {session.time}
                        </p>
                      </div>
                      {session.meetingLink && (
                        <Button 
                          size="sm" 
                          variant="outline"
                          onClick={() => window.open(session.meetingLink, '_blank')}
                        >
                          Join
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Active Mentorships */}
        {displayActiveMentorships.length > 0 && (
          <div className="px-4 pb-6">
            <h3 className="text-sm mb-3">Active Mentorships</h3>
            <div className="space-y-2">
              {displayActiveMentorships.map((mentorship) => (
                <Card key={mentorship.id}>
                  <CardContent className="p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm">{mentorship.alumniName}</p>
                        <p className="text-xs text-gray-600 mt-1">
                          Since {new Date(mentorship.requestDate).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant="secondary" className="bg-green-100 text-green-700">
                        Active
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
