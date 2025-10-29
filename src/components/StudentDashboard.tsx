import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Progress } from './ui/progress';
import { 
  Users, 
  Calendar as CalendarIcon, 
  MessageSquare, 
  CheckCircle, 
  Clock,
  Video,
  ExternalLink,
  Loader2,
  Plus
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { mockAlumni, mockEvents } from '../data/mockData';
import { apiRequest } from '../utils/supabase/client';
import { ScheduleSessionDialog } from './ScheduleSessionDialog';
import { toast } from 'sonner@2.0.3';
import { format } from 'npm:date-fns@3';

interface StudentDashboardProps {
  onNavigate: (page: string) => void;
}

export function StudentDashboard({ onNavigate }: StudentDashboardProps) {
  const [requests, setRequests] = useState<any[]>([]);
  const [sessions, setSessions] = useState<any[]>([]);
  const [alumniMap, setAlumniMap] = useState<Map<string, any>>(new Map());
  const [loading, setLoading] = useState(true);
  const [scheduleDialogOpen, setScheduleDialogOpen] = useState(false);
  const [selectedMentorship, setSelectedMentorship] = useState<any>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch all alumni to build a lookup map
      const { alumni } = await apiRequest('/alumni');
      const map = new Map();
      alumni.forEach((a: any) => map.set(a.id, a));
      setAlumniMap(map);

      // Fetch mentorship requests
      const { requests: fetchedRequests } = await apiRequest('/mentorship/requests');
      setRequests(fetchedRequests || []);

      // Fetch sessions
      const { sessions: fetchedSessions } = await apiRequest('/sessions');
      setSessions(fetchedSessions || []);
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const handleScheduleSession = async (sessionData: any) => {
    try {
      const { session } = await apiRequest('/sessions', {
        method: 'POST',
        body: JSON.stringify(sessionData),
      });

      toast.success('Session scheduled successfully!');
      setScheduleDialogOpen(false);
      setSelectedMentorship(null);
      
      // Refresh sessions
      fetchData();
    } catch (error: any) {
      console.error('Error scheduling session:', error);
      toast.error('Failed to schedule session', {
        description: error.message || 'Please try again.'
      });
    }
  };

  const activeMentorships = requests.filter(r => r.status === 'active');
  const pendingRequests = requests.filter(r => r.status === 'pending');
  const completedMentorships = requests.filter(r => r.status === 'completed');

  // Mock data fallback for demo
  const activeMentorshipsDemo = [
    {
      alumni: mockAlumni[0],
      status: 'active',
      nextMeeting: '2025-10-15 at 2:00 PM',
      sessionsCompleted: 3,
      totalSessions: 5
    },
    {
      alumni: mockAlumni[2],
      status: 'active',
      nextMeeting: '2025-10-18 at 10:00 AM',
      sessionsCompleted: 1,
      totalSessions: 4
    }
  ];

  const pendingRequestsDemo = [
    {
      alumni: mockAlumni[3],
      requestedAt: '2025-10-08',
      status: 'pending'
    }
  ];

  const completedMentorshipsDemo = [
    {
      alumni: mockAlumni[1],
      completedAt: '2025-09-30',
      sessionsCompleted: 5
    }
  ];

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-4 md:py-8">
        {/* Header */}
        <div className="mb-4 md:mb-8">
          <h1 className="mb-1 md:mb-2 text-xl md:text-2xl">My Dashboard</h1>
          <p className="text-sm md:text-base text-muted-foreground">
            Track your mentorship journey
          </p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-6 md:mb-8">
          <Card>
            <CardContent className="pt-4 md:pt-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs md:text-sm text-muted-foreground">Active</p>
                  <Users className="w-5 h-5 md:w-6 md:h-6 text-blue-600" />
                </div>
                <p className="text-2xl md:text-3xl">{activeMentorships.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 md:pt-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs md:text-sm text-muted-foreground">Sessions</p>
                  <CalendarIcon className="w-5 h-5 md:w-6 md:h-6 text-green-600" />
                </div>
                <p className="text-2xl md:text-3xl">{sessions.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 md:pt-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs md:text-sm text-muted-foreground">Pending</p>
                  <Clock className="w-5 h-5 md:w-6 md:h-6 text-yellow-600" />
                </div>
                <p className="text-2xl md:text-3xl">{pendingRequests.length}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-4 md:pt-6">
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <p className="text-xs md:text-sm text-muted-foreground">Done</p>
                  <CheckCircle className="w-5 h-5 md:w-6 md:h-6 text-purple-600" />
                </div>
                <p className="text-2xl md:text-3xl">{completedMentorships.length}</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid lg:grid-cols-3 gap-4 md:gap-8">
          <div className="lg:col-span-2">
            <Tabs defaultValue="active" className="w-full">
              <TabsList className="grid w-full grid-cols-3 h-auto">
                <TabsTrigger value="active" className="text-xs md:text-sm py-2">
                  Active ({activeMentorships.length > 0 ? activeMentorships.length : activeMentorshipsDemo.length})
                </TabsTrigger>
                <TabsTrigger value="pending" className="text-xs md:text-sm py-2">
                  Pending ({pendingRequests.length > 0 ? pendingRequests.length : pendingRequestsDemo.length})
                </TabsTrigger>
                <TabsTrigger value="completed" className="text-xs md:text-sm py-2">
                  Done ({completedMentorships.length > 0 ? completedMentorships.length : completedMentorshipsDemo.length})
                </TabsTrigger>
              </TabsList>



              {/* Active Mentorships */}
              <TabsContent value="active" className="space-y-4">
                {loading && (
                  <div className="flex justify-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                  </div>
                )}

                {!loading && (activeMentorships.length > 0 ? activeMentorships : activeMentorshipsDemo).map((mentorship, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <ImageWithFallback 
                          src={mentorship.alumni.avatar} 
                          alt={mentorship.alumni.name}
                          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="mb-1">{mentorship.alumni.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {mentorship.alumni.title} at {mentorship.alumni.company}
                              </p>
                            </div>
                            <Badge variant="outline" className="bg-green-100 text-green-700 border-green-300">
                              Active
                            </Badge>
                          </div>

                          <div className="space-y-3 mt-4">
                            <div className="flex items-center gap-2 text-sm">
                              <CalendarIcon className="w-4 h-4 text-muted-foreground" />
                              <span>Next session: {mentorship.nextMeeting}</span>
                            </div>

                            <div>
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="text-muted-foreground">Progress</span>
                                <span>{mentorship.sessionsCompleted} of {mentorship.totalSessions} sessions</span>
                              </div>
                              <Progress 
                                value={(mentorship.sessionsCompleted / mentorship.totalSessions) * 100} 
                              />
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => {
                                  setSelectedMentorship({
                                    id: mentorship.id || `demo-${idx}`,
                                    alumniName: mentorship.alumni?.name || 'Mentor'
                                  });
                                  setScheduleDialogOpen(true);
                                }}
                              >
                                <Plus className="w-4 h-4 mr-2" />
                                Schedule
                              </Button>
                              <Button size="sm">
                                <Video className="w-4 h-4 mr-2" />
                                Join
                              </Button>
                              <Button size="sm" variant="outline">
                                <MessageSquare className="w-4 h-4 mr-2" />
                                Message
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}

                {activeMentorships.length === 0 && (
                  <Card>
                    <CardContent className="py-12 text-center">
                      <p className="text-muted-foreground mb-4">
                        You don't have any active mentorships yet.
                      </p>
                      <Button onClick={() => onNavigate('directory')}>
                        Find a Mentor
                      </Button>
                    </CardContent>
                  </Card>
                )}
              </TabsContent>

              {/* Pending Requests */}
              <TabsContent value="pending" className="space-y-4">
                {!loading && (pendingRequests.length > 0 ? pendingRequests : pendingRequestsDemo).map((request, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <ImageWithFallback 
                          src={request.alumni.avatar} 
                          alt={request.alumni.name}
                          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="mb-1">{request.alumni.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {request.alumni.title} at {request.alumni.company}
                              </p>
                            </div>
                            <Badge variant="outline" className="bg-yellow-100 text-yellow-700 border-yellow-300">
                              Pending
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            Request sent on {request.requestedAt}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>

              {/* Completed */}
              <TabsContent value="completed" className="space-y-4">
                {!loading && (completedMentorships.length > 0 ? completedMentorships : completedMentorshipsDemo).map((mentorship, idx) => (
                  <Card key={idx}>
                    <CardContent className="pt-6">
                      <div className="flex items-start gap-4">
                        <ImageWithFallback 
                          src={mentorship.alumni.avatar} 
                          alt={mentorship.alumni.name}
                          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                        />
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h3 className="mb-1">{mentorship.alumni.name}</h3>
                              <p className="text-sm text-muted-foreground">
                                {mentorship.alumni.title} at {mentorship.alumni.company}
                              </p>
                            </div>
                            <Badge variant="outline" className="bg-blue-100 text-blue-700 border-blue-300">
                              Completed
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mt-2">
                            Completed {mentorship.sessionsCompleted} sessions • Ended on {mentorship.completedAt}
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Upcoming Events */}
            <Card>
              <CardHeader>
                <CardTitle>Upcoming Events</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockEvents.slice(0, 3).map((event) => (
                  <div key={event.id} className="pb-4 border-b last:border-0 last:pb-0">
                    <div className="flex items-start justify-between mb-1">
                      <h4 className="text-sm">{event.title}</h4>
                      <Badge variant="secondary" className="text-xs">
                        {event.type}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-2">
                      {new Date(event.date).toLocaleDateString('en-US', { 
                        month: 'short', 
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </p>
                    <Button size="sm" variant="outline" className="w-full">
                      <ExternalLink className="w-3 h-3 mr-2" />
                      View Details
                    </Button>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('directory')}
                >
                  <Users className="w-4 h-4 mr-2" />
                  Browse Mentors
                </Button>
                <Button 
                  className="w-full justify-start" 
                  variant="outline"
                  onClick={() => onNavigate('calendar')}
                >
                  <CalendarIcon className="w-4 h-4 mr-2" />
                  View Calendar
                </Button>
                <Button className="w-full justify-start" variant="outline">
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Messages
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Schedule Session Dialog */}
      {selectedMentorship && (
        <ScheduleSessionDialog
          open={scheduleDialogOpen}
          onClose={() => {
            setScheduleDialogOpen(false);
            setSelectedMentorship(null);
          }}
          onSchedule={handleScheduleSession}
          mentorshipId={selectedMentorship.id}
          mentorName={selectedMentorship.alumniName}
        />
      )}
    </div>
  );
}
