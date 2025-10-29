import { useState, useEffect } from 'react';
import { Button } from './components/ui/button';
import { GraduationCap, Home, Users, LayoutDashboard, LogOut, LogIn, Calendar } from 'lucide-react';
import { HomePage } from './components/HomePage';
import { AlumniDirectory } from './components/AlumniDirectory';
import { StudentDashboard } from './components/StudentDashboard';
import { MobileDashboard } from './components/MobileDashboard';
import { CalendarView } from './components/CalendarView';
import { MentorshipRequestSheet } from './components/MentorshipRequestSheet';
import { AuthDialog } from './components/AuthDialog';
import { AuthSelector, AuthView } from './components/AuthSelector';
import { MobileNavigation } from './components/MobileNavigation';
import { MobileHeader } from './components/MobileHeader';
import { Feed } from './components/Feed';
import { AdminDashboard } from './components/AdminDashboard';
import { SplashScreen } from './components/SplashScreen';
import { BackendStatusBadge } from './components/BackendStatusBadge';
import { Alumni } from './types';
import { toast } from 'sonner@2.0.3';
import { Toaster } from './components/ui/sonner';
import { useAuth } from './hooks/useAuth';
import { apiRequest } from './utils/supabase/client';
import { mockAlumni } from './data/mockData';

type Page = 'home' | 'directory' | 'dashboard' | 'calendar' | 'profile' | 'feed';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedAlumni, setSelectedAlumni] = useState<Alumni | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isAuthDialogOpen, setIsAuthDialogOpen] = useState(false);
  const [showAuthSelector, setShowAuthSelector] = useState(false);
  const [authView, setAuthView] = useState<AuthView>('selector');
  const { user, loading, signOut } = useAuth();

  // Initialize mock alumni data in backend on first load
  useEffect(() => {
    const initializeData = async () => {
      try {
        // Check if alumni data exists
        const { alumni } = await apiRequest('/alumni');
        
        // If no alumni exist, seed with mock data
        if (!alumni || alumni.length === 0) {
          console.log('Seeding alumni data...');
          for (const alumniData of mockAlumni) {
            try {
              await apiRequest('/alumni', {
                method: 'POST',
                body: JSON.stringify(alumniData),
              });
            } catch (err) {
              console.log('Error seeding alumni:', err);
              // Continue with next alumni
            }
          }
        }
      } catch (error) {
        console.log('Could not initialize data:', error);
      }
    };

    if (!loading) {
      initializeData();
    }
  }, [loading]);

  const handleConnectRequest = (alumni: Alumni) => {
    if (!user) {
      toast.error('Please sign in', {
        description: 'You need to be signed in to request mentorship.'
      });
      setIsAuthDialogOpen(true);
      return;
    }

    setSelectedAlumni(alumni);
    setIsDialogOpen(true);
  };

  const handleSubmitRequest = async (message: string) => {
    if (!selectedAlumni || !user) return;

    try {
      await apiRequest('/mentorship/request', {
        method: 'POST',
        body: JSON.stringify({
          alumniId: selectedAlumni.id,
          message
        }),
      });

      toast.success('Mentorship Request Sent!', {
        description: `Your request has been sent to ${selectedAlumni.name}. They'll review it and get back to you soon.`
      });
      
      setIsDialogOpen(false);
      setSelectedAlumni(null);
    } catch (error: any) {
      console.error('Error submitting request:', error);
      toast.error('Failed to send request', {
        description: error.message || 'Please try again.'
      });
    }
  };

  const handleNavigate = (page: string) => {
    if ((page === 'dashboard' || page === 'calendar' || page === 'profile') && !user) {
      toast.error('Please sign in', {
        description: 'You need to be signed in to access this page.'
      });
      setIsAuthDialogOpen(true);
      return;
    }
    setCurrentPage(page as Page);
  };

  const handleSignOut = async () => {
    await signOut();
    setCurrentPage('home');
    toast.success('Signed out successfully');
  };

  // Show splash screen on first load
  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />;
  }

  return (
    <div className="min-h-screen bg-background pb-16 md:pb-0">
      {/* Mobile Header - Hidden when auth selector is shown */}
      {!showAuthSelector && (
        <div className="md:hidden">
          <MobileHeader 
            user={user}
            onSignIn={() => {
              setAuthView('selector');
              setShowAuthSelector(true);
            }}
            onSignOut={handleSignOut}
          />
        </div>
      )}

      {/* Desktop Header - Hidden when auth selector is shown */}
      {!showAuthSelector && (
        <header className="hidden md:block sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
          <div className="container mx-auto px-4">
            <div className="flex h-16 items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-primary-foreground" />
                </div>
                <div>
                  <h1 className="text-lg">AlumniConnect</h1>
                  <p className="text-xs text-muted-foreground">Mentorship Platform</p>
                </div>
              </div>

              <nav className="flex items-center gap-2">
                <Button
                  variant={currentPage === 'home' ? 'default' : 'ghost'}
                  onClick={() => setCurrentPage('home')}
                  size="sm"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Button>
                <Button
                  variant={currentPage === 'directory' ? 'default' : 'ghost'}
                  onClick={() => setCurrentPage('directory')}
                  size="sm"
                >
                  <Users className="w-4 h-4 mr-2" />
                  Find Mentors
                </Button>
                <Button
                  variant={currentPage === 'dashboard' ? 'default' : 'ghost'}
                  onClick={() => handleNavigate('dashboard')}
                  size="sm"
                >
                  <LayoutDashboard className="w-4 h-4 mr-2" />
                  Dashboard
                </Button>
                <Button
                  variant={currentPage === 'calendar' ? 'default' : 'ghost'}
                  onClick={() => handleNavigate('calendar')}
                  size="sm"
                >
                  <Calendar className="w-4 h-4 mr-2" />
                  Calendar
                </Button>

                {user ? (
                  <Button
                    variant="ghost"
                    onClick={handleSignOut}
                    size="sm"
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                ) : (
                  <Button
                    variant="default"
                    onClick={() => {
                      setAuthView('selector');
                      setShowAuthSelector(true);
                    }}
                    size="sm"
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Sign In
                  </Button>
                )}
              </nav>
            </div>
          </div>
        </header>
      )}

      {/* Main Content */}
      <main className="min-h-[calc(100vh-3.5rem-4rem)] md:min-h-0">
        {currentPage === 'home' && <HomePage onNavigate={handleNavigate} />}
        {currentPage === 'feed' && <Feed />}
        {currentPage === 'directory' && (
          <AlumniDirectory onConnectRequest={handleConnectRequest} />
        )}
        {currentPage === 'dashboard' && user?.user_metadata?.role === 'admin' && (
          <AdminDashboard />
        )}
        {currentPage === 'dashboard' && user?.user_metadata?.role !== 'admin' && (
          <div className="md:hidden">
            <MobileDashboard onNavigate={handleNavigate} />
          </div>
        )}
        {currentPage === 'dashboard' && user?.user_metadata?.role !== 'admin' && (
          <div className="hidden md:block">
            <StudentDashboard onNavigate={handleNavigate} />
          </div>
        )}
        {currentPage === 'calendar' && <CalendarView />}
        {currentPage === 'profile' && !user && (
          <AuthSelector 
            onClose={() => setCurrentPage('home')}
            initialView="selector"
            onViewChange={(view) => setAuthView(view)}
          />
        )}
        {currentPage === 'profile' && user && (
          <div className="container mx-auto px-4 py-6">
            <h1 className="mb-4">Profile</h1>
            <div className="space-y-4">
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Name</p>
                <p>{user.user_metadata?.name || 'User'}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Email</p>
                <p>{user.email}</p>
              </div>
              <div className="p-4 border rounded-lg">
                <p className="text-sm text-muted-foreground mb-1">Account Type</p>
                <p className="capitalize">{user.user_metadata?.userType || 'Student'}</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation - Hidden when auth selector is shown */}
      {!showAuthSelector && currentPage !== 'profile' && (
        <MobileNavigation 
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isAuthenticated={!!user}
        />
      )}
      {!showAuthSelector && currentPage === 'profile' && user && (
        <MobileNavigation 
          currentPage={currentPage}
          onNavigate={handleNavigate}
          isAuthenticated={!!user}
        />
      )}

      {/* Desktop Footer - Hidden when on profile page without authentication */}
      {!(currentPage === 'profile' && !user) && (
        <footer className="hidden md:block border-t bg-muted/30 mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-primary-foreground" />
                </div>
                <span>AlumniConnect</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Connecting students with successful alumni for meaningful mentorship and career guidance.
              </p>
            </div>
            
            <div>
              <h4 className="mb-4">For Students</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Find a Mentor</a></li>
                <li><a href="#" className="hover:text-foreground">Browse Events</a></li>
                <li><a href="#" className="hover:text-foreground">Success Stories</a></li>
                <li><a href="#" className="hover:text-foreground">Resources</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">For Alumni</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Become a Mentor</a></li>
                <li><a href="#" className="hover:text-foreground">Host an Event</a></li>
                <li><a href="#" className="hover:text-foreground">Alumni Network</a></li>
                <li><a href="#" className="hover:text-foreground">Impact Dashboard</a></li>
              </ul>
            </div>

            <div>
              <h4 className="mb-4">About</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><a href="#" className="hover:text-foreground">Our Mission</a></li>
                <li><a href="#" className="hover:text-foreground">Contact Us</a></li>
                <li><a href="#" className="hover:text-foreground">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-foreground">Terms of Service</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 AlumniConnect. All rights reserved.</p>
          </div>
        </div>
        </footer>
      )}

      {/* Mentorship Request Sheet/Dialog */}
      <MentorshipRequestSheet
        alumni={selectedAlumni}
        open={isDialogOpen}
        onClose={() => {
          setIsDialogOpen(false);
          setSelectedAlumni(null);
        }}
        onSubmit={handleSubmitRequest}
      />

      {/* Auth Selector (Mobile) */}
      {showAuthSelector && (
        <AuthSelector onClose={() => setShowAuthSelector(false)} />
      )}

      {/* Auth Dialog (Desktop fallback) */}
      <AuthDialog
        open={isAuthDialogOpen}
        onClose={() => setIsAuthDialogOpen(false)}
        onSuccess={() => {
          toast.success('Welcome to AlumniConnect!');
        }}
      />

      {/* Toast Notifications */}
      <Toaster />

      {/* Backend Status Badge */}
      <BackendStatusBadge />
    </div>
  );
}
