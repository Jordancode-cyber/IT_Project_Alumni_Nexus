import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';
import { 
  CalendarIcon, 
  Clock, 
  MapPin, 
  Video,
  Loader2,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { apiRequest } from '../utils/supabase/client';
import { toast } from 'sonner@2.0.3';
import { format, isSameDay, parseISO, startOfMonth, endOfMonth, addMonths, subMonths } from 'date-fns';

export function CalendarView() {
  const [sessions, setSessions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [currentMonth, setCurrentMonth] = useState<Date>(new Date());

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      setLoading(true);
      const { sessions: fetchedSessions } = await apiRequest('/sessions');
      setSessions(fetchedSessions || []);
    } catch (error) {
      console.error('Error fetching sessions:', error);
      toast.error('Failed to load sessions');
    } finally {
      setLoading(false);
    }
  };

  // Get sessions for selected date
  const sessionsForDate = sessions.filter(session => {
    try {
      const sessionDate = parseISO(session.date);
      return isSameDay(sessionDate, selectedDate);
    } catch {
      return false;
    }
  });

  // Get dates that have sessions
  const datesWithSessions = sessions.map(s => {
    try {
      return parseISO(s.date);
    } catch {
      return null;
    }
  }).filter(Boolean) as Date[];

  const handleCancelSession = async (sessionId: string) => {
    try {
      await apiRequest(`/sessions/${sessionId}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'cancelled' }),
      });
      
      toast.success('Session cancelled');
      fetchSessions();
    } catch (error: any) {
      console.error('Error cancelling session:', error);
      toast.error('Failed to cancel session');
    }
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="mb-2">Calendar</h1>
          <p className="text-muted-foreground">
            View and manage your mentorship sessions
          </p>
        </div>

        {loading ? (
          <div className="flex justify-center py-12">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Calendar */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle>
                      {format(currentMonth, 'MMMM yyyy')}
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentMonth(subMonths(currentMonth, 1))}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentMonth(new Date())}
                      >
                        Today
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setCurrentMonth(addMonths(currentMonth, 1))}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={(date) => date && setSelectedDate(date)}
                    month={currentMonth}
                    onMonthChange={setCurrentMonth}
                    className="rounded-md border"
                    modifiers={{
                      hasSession: datesWithSessions,
                    }}
                    modifiersStyles={{
                      hasSession: {
                        fontWeight: 'bold',
                        textDecoration: 'underline',
                      },
                    }}
                  />

                  <div className="mt-4 p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 bg-primary rounded-full" />
                      <span>Selected date</span>
                      <div className="w-3 h-3 border-2 border-primary rounded-full ml-4" />
                      <span className="underline">Has sessions</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sessions for selected date */}
            <div>
              <Card>
                <CardHeader>
                  <CardTitle>
                    {format(selectedDate, 'EEEE, MMM d')}
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    {sessionsForDate.length} session{sessionsForDate.length !== 1 ? 's' : ''}
                  </p>
                </CardHeader>
                <CardContent>
                  {sessionsForDate.length > 0 ? (
                    <div className="space-y-4">
                      {sessionsForDate.map((session) => (
                        <div
                          key={session.id}
                          className="p-4 border rounded-lg space-y-3"
                        >
                          <div>
                            <h4 className="mb-1">{session.title}</h4>
                            <div className="flex items-center gap-2 text-sm text-muted-foreground">
                              <Clock className="w-3 h-3" />
                              <span>
                                {session.time} ({session.duration} min)
                              </span>
                            </div>
                          </div>

                          {session.meetingLink && (
                            <div className="flex items-center gap-2 text-sm">
                              <Video className="w-3 h-3 text-muted-foreground" />
                              <a
                                href={session.meetingLink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-primary hover:underline truncate"
                              >
                                Join meeting
                              </a>
                            </div>
                          )}

                          {session.notes && (
                            <p className="text-sm text-muted-foreground">
                              {session.notes}
                            </p>
                          )}

                          <div className="flex gap-2">
                            <Badge
                              variant={
                                session.status === 'scheduled'
                                  ? 'default'
                                  : session.status === 'completed'
                                  ? 'secondary'
                                  : 'outline'
                              }
                              className="text-xs"
                            >
                              {session.status}
                            </Badge>
                          </div>

                          {session.status === 'scheduled' && (
                            <div className="flex gap-2 pt-2">
                              {session.meetingLink && (
                                <Button
                                  size="sm"
                                  className="flex-1"
                                  onClick={() => window.open(session.meetingLink, '_blank')}
                                >
                                  <Video className="w-3 h-3 mr-2" />
                                  Join
                                </Button>
                              )}
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleCancelSession(session.id)}
                              >
                                Cancel
                              </Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <CalendarIcon className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p>No sessions scheduled</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Upcoming Sessions */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle>Upcoming Sessions</CardTitle>
                </CardHeader>
                <CardContent>
                  {sessions
                    .filter(s => {
                      try {
                        const sessionDate = parseISO(s.date);
                        return sessionDate >= new Date() && s.status === 'scheduled';
                      } catch {
                        return false;
                      }
                    })
                    .sort((a, b) => {
                      try {
                        return parseISO(a.date).getTime() - parseISO(b.date).getTime();
                      } catch {
                        return 0;
                      }
                    })
                    .slice(0, 3)
                    .map((session) => (
                      <div
                        key={session.id}
                        className="pb-4 mb-4 border-b last:border-0 last:mb-0 last:pb-0"
                      >
                        <h4 className="text-sm mb-1">{session.title}</h4>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <CalendarIcon className="w-3 h-3" />
                          <span>
                            {format(parseISO(session.date), 'MMM d')} at {session.time}
                          </span>
                        </div>
                      </div>
                    ))}

                  {sessions.filter(s => {
                    try {
                      return parseISO(s.date) >= new Date() && s.status === 'scheduled';
                    } catch {
                      return false;
                    }
                  }).length === 0 && (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No upcoming sessions
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
