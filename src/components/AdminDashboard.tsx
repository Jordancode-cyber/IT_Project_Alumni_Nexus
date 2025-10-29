import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { UserCheck, UserX, Users, Calendar, CheckCircle, XCircle, Loader2 } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { apiRequest } from '../utils/supabase/client';
import { createClient } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';

interface Registration {
  name: string;
  registrationNumber: string;
  program: string;
  yearRegistered: string;
  category: string;
  gender: string;
  status: string;
  submittedAt: string;
  email?: string;
}

export function AdminDashboard() {
  const [registrations, setRegistrations] = useState<Registration[]>([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState<string | null>(null);
  const [newRegistrationCount, setNewRegistrationCount] = useState(0);

  useEffect(() => {
    fetchRegistrations();
    
    // Poll for new registrations every 10 seconds
    const interval = setInterval(() => {
      fetchRegistrations(true);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  const fetchRegistrations = async (isPolling = false) => {
    try {
      if (!isPolling) setLoading(true);
      
      // Fetch all registrations from backend
      const response = await apiRequest('/admin/registrations', {
        headers: {
          'Authorization': `Bearer ${publicAnonKey}`
        }
      });
      
      const newRegs = response.registrations || [];
      
      // Check for new pending registrations
      if (isPolling && registrations.length > 0) {
        const oldPendingCount = registrations.filter(r => r.status === 'pending').length;
        const newPendingCount = newRegs.filter((r: Registration) => r.status === 'pending').length;
        
        if (newPendingCount > oldPendingCount) {
          const diff = newPendingCount - oldPendingCount;
          setNewRegistrationCount(diff);
          
          // Show toast notification
          toast.success('New Registration!', {
            description: `${diff} new student registration${diff > 1 ? 's' : ''} pending approval`,
            duration: 6000,
          });
          
          // Play notification sound if available
          try {
            const audio = new Audio('data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbq2EcBj+a2/LDciUFLIHO8tiJNwgZaLvt559NEAxQp+PwtmMcBjiR1/LMeSwFJHfH8N2QQAoUXrTp66hVFApGn+DyvmwhBSuBzvLZiTYJGGS87OiYSw0NUKfk8LRgGwU7k9jxy3kvBSl+zPLaizsKFGK56+mnUxMJS5vb77tiHAU7k9ryy30vBSl8y/HajDwLFGO56+mnVBQJSpnb77toHQU6ktbxzX0vBSl7yvDb');
            audio.play().catch(() => {});
          } catch (e) {
            // Ignore audio errors
          }
        }
      }
      
      setRegistrations(newRegs);
    } catch (error) {
      console.error('Error fetching registrations:', error);
      if (!isPolling) {
        toast.error('Failed to load registrations');
      }
    } finally {
      if (!isPolling) setLoading(false);
    }
  };

  const handleApprove = async (registration: Registration) => {
    try {
      setProcessingId(registration.registrationNumber);
      
      const supabase = createClient(
        `https://${projectId}.supabase.co`,
        publicAnonKey
      );

      // Create Supabase user account for the student
      const email = `${registration.registrationNumber}@student.alumniconnect.edu`;
      const password = registration.registrationNumber; // Simple password, they can change it later

      // Note: This would normally be done on backend with service role key
      // For now, we'll just update the status
      await apiRequest('/admin/approve-registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          registrationNumber: registration.registrationNumber,
          email
        })
      });

      toast.success('Registration approved!', {
        description: `${registration.name} can now log in with their registration number.`
      });

      // Refresh list
      fetchRegistrations();
    } catch (error) {
      console.error('Error approving registration:', error);
      toast.error('Failed to approve registration');
    } finally {
      setProcessingId(null);
    }
  };

  const handleReject = async (registration: Registration) => {
    try {
      setProcessingId(registration.registrationNumber);

      await apiRequest('/admin/reject-registration', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({
          registrationNumber: registration.registrationNumber
        })
      });

      toast.success('Registration rejected');
      fetchRegistrations();
    } catch (error) {
      console.error('Error rejecting registration:', error);
      toast.error('Failed to reject registration');
    } finally {
      setProcessingId(null);
    }
  };

  const pendingRegistrations = registrations.filter(r => r.status === 'pending');
  const approvedRegistrations = registrations.filter(r => r.status === 'approved');
  const rejectedRegistrations = registrations.filter(r => r.status === 'rejected');

  return (
    <div className="container mx-auto px-4 py-6 max-w-6xl">
      <div className="mb-6">
        <h1 className="text-2xl mb-2">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Manage student and alumni registrations
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Total</p>
                <p className="text-2xl">{registrations.length}</p>
              </div>
              <Users className="w-8 h-8 text-gray-400" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Pending</p>
                <p className="text-2xl">{pendingRegistrations.length}</p>
              </div>
              <Calendar className="w-8 h-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Approved</p>
                <p className="text-2xl">{approvedRegistrations.length}</p>
              </div>
              <CheckCircle className="w-8 h-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground">Rejected</p>
                <p className="text-2xl">{rejectedRegistrations.length}</p>
              </div>
              <XCircle className="w-8 h-8 text-red-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Registrations List */}
      <Tabs defaultValue="pending" onValueChange={() => setNewRegistrationCount(0)}>
        <TabsList className="mb-4">
          <TabsTrigger value="pending" className="relative">
            Pending ({pendingRegistrations.length})
            {newRegistrationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                {newRegistrationCount}
              </span>
            )}
          </TabsTrigger>
          <TabsTrigger value="approved">
            Approved ({approvedRegistrations.length})
          </TabsTrigger>
          <TabsTrigger value="rejected">
            Rejected ({rejectedRegistrations.length})
          </TabsTrigger>
        </TabsList>

        <TabsContent value="pending">
          {loading ? (
            <div className="flex justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            </div>
          ) : pendingRegistrations.length === 0 ? (
            <Card>
              <CardContent className="py-12 text-center text-muted-foreground">
                No pending registrations
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-4">
              {pendingRegistrations.map((reg) => (
                <RegistrationCard
                  key={reg.registrationNumber}
                  registration={reg}
                  onApprove={handleApprove}
                  onReject={handleReject}
                  processing={processingId === reg.registrationNumber}
                />
              ))}
            </div>
          )}
        </TabsContent>

        <TabsContent value="approved">
          <div className="space-y-4">
            {approvedRegistrations.map((reg) => (
              <RegistrationCard key={reg.registrationNumber} registration={reg} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="rejected">
          <div className="space-y-4">
            {rejectedRegistrations.map((reg) => (
              <RegistrationCard key={reg.registrationNumber} registration={reg} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

function RegistrationCard({ 
  registration, 
  onApprove, 
  onReject,
  processing 
}: { 
  registration: Registration; 
  onApprove?: (reg: Registration) => void;
  onReject?: (reg: Registration) => void;
  processing?: boolean;
}) {
  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center gap-3">
              <h3 className="font-semibold">{registration.name}</h3>
              <Badge variant={
                registration.status === 'approved' ? 'default' :
                registration.status === 'rejected' ? 'destructive' :
                'secondary'
              }>
                {registration.status}
              </Badge>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-sm text-muted-foreground">
              <div>
                <span className="font-medium">Reg. Number:</span> {registration.registrationNumber}
              </div>
              <div>
                <span className="font-medium">Category:</span> {registration.category}
              </div>
              <div>
                <span className="font-medium">Program:</span> {registration.program}
              </div>
              <div>
                <span className="font-medium">Year:</span> {registration.yearRegistered}
              </div>
              <div>
                <span className="font-medium">Gender:</span> {registration.gender}
              </div>
              <div>
                <span className="font-medium">Submitted:</span> {new Date(registration.submittedAt).toLocaleDateString()}
              </div>
            </div>
          </div>

          {registration.status === 'pending' && onApprove && onReject && (
            <div className="flex gap-2">
              <Button
                size="sm"
                onClick={() => onApprove(registration)}
                disabled={processing}
                className="bg-green-600 hover:bg-green-700"
              >
                {processing ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <UserCheck className="w-4 h-4 mr-1" />
                    Approve
                  </>
                )}
              </Button>
              <Button
                size="sm"
                variant="destructive"
                onClick={() => onReject(registration)}
                disabled={processing}
              >
                <UserX className="w-4 h-4 mr-1" />
                Reject
              </Button>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
