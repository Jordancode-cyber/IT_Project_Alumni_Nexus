import { useState, useEffect } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { UserCircle, Shield, UserPlus } from 'lucide-react';
import { RegistrationForm } from './RegistrationForm';
import { StudentLoginForm } from './StudentLoginForm';
import { AdminLoginForm } from './AdminLoginForm';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

export type AuthView = 'selector' | 'register' | 'student-login' | 'admin-login';

interface AuthSelectorProps {
  onClose: () => void;
  initialView?: AuthView;
  onViewChange?: (view: AuthView) => void;
}

export function AuthSelector({ onClose, initialView = 'selector', onViewChange }: AuthSelectorProps) {
  const [currentView, setCurrentView] = useState<AuthView>(initialView);
  const [showHelpDialog, setShowHelpDialog] = useState(false);

  // Update local view when initialView prop changes
  useEffect(() => {
    setCurrentView(initialView);
  }, [initialView]);

  // Notify parent when view changes
  const handleViewChange = (view: AuthView) => {
    setCurrentView(view);
    onViewChange?.(view);
  };

  if (currentView === 'register') {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <RegistrationForm 
          onSuccess={() => {
            handleViewChange('selector');
            onClose();
          }}
          onNeedHelp={() => setShowHelpDialog(true)}
          onBack={() => handleViewChange('selector')}
        />
        <HelpDialog open={showHelpDialog} onClose={() => setShowHelpDialog(false)} />
      </div>
    );
  }

  if (currentView === 'student-login') {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <StudentLoginForm 
          onSuccess={() => {
            handleViewChange('selector');
            onClose();
          }}
          onNeedHelp={() => setShowHelpDialog(true)}
          onBack={() => handleViewChange('selector')}
        />
        <HelpDialog open={showHelpDialog} onClose={() => setShowHelpDialog(false)} />
      </div>
    );
  }

  if (currentView === 'admin-login') {
    return (
      <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
        <AdminLoginForm 
          onSuccess={() => {
            handleViewChange('selector');
            onClose();
          }}
          onNeedHelp={() => setShowHelpDialog(true)}
          onBack={() => handleViewChange('selector')}
        />
        <HelpDialog open={showHelpDialog} onClose={() => setShowHelpDialog(false)} />
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-white z-50 overflow-y-auto">
      <div className="min-h-screen flex flex-col">
        {/* UCU Logo */}
        <div className="px-6 pt-[108px]">
          <img 
            src={imgUcuResized} 
            alt="Uganda Christian University" 
            className="w-full h-[81px] object-contain"
          />
        </div>

        {/* Header */}
        <div className="px-6 pt-12 text-center">
          <h1 className="font-semibold text-[20px] text-black">Welcome to AlumniConnect</h1>
          <p className="font-medium text-[14px] text-gray-600 mt-2">
            Choose how you'd like to continue
          </p>
        </div>

        {/* Options */}
        <div className="px-6 pt-12 space-y-4 flex-1">
          {/* Register */}
          <Card className="border-2 border-gray-200 hover:border-primary transition-colors cursor-pointer" onClick={() => handleViewChange('register')}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--ucu-blue-light))] flex items-center justify-center shrink-0">
                  <UserPlus className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[16px] text-black mb-1">New Registration</h3>
                  <p className="text-[14px] text-gray-600">
                    Submit your details to register as a new student or alumni
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Student Login */}
          <Card className="border-2 border-gray-200 hover:border-primary transition-colors cursor-pointer" onClick={() => handleViewChange('student-login')}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--ucu-blue-light))] flex items-center justify-center shrink-0">
                  <UserCircle className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[16px] text-black mb-1">Student/Alumni Login</h3>
                  <p className="text-[14px] text-gray-600">
                    Login with your registration or access number
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Admin Login */}
          <Card className="border-2 border-gray-200 hover:border-primary transition-colors cursor-pointer" onClick={() => handleViewChange('admin-login')}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[hsl(var(--ucu-blue-light))] flex items-center justify-center shrink-0">
                  <Shield className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-[16px] text-black mb-1">Admin Access</h3>
                  <p className="text-[14px] text-gray-600">
                    Administrative login for system management
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Back Button */}
        <div className="px-6 pb-6">
          <Button
            variant="outline"
            onClick={onClose}
            className="w-full h-[40px] rounded-[8px]"
          >
            Back to Home
          </Button>
        </div>

        {/* Home Indicator */}
        <div className="h-[34px] flex items-end justify-center pb-[8px]">
          <div className="w-[134px] h-[5px] bg-black rounded-[100px]" />
        </div>
      </div>
    </div>
  );
}

function HelpDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Need Help?</DialogTitle>
          <DialogDescription>
            <div className="space-y-3 text-sm">
              <p><strong>Registration:</strong> Submit your details and wait for admin approval before you can log in.</p>
              <p><strong>Student/Alumni Login:</strong> Use your registration or access number provided after approval.</p>
              <p><strong>Admin Login:</strong> Only for authorized administrators. Contact IT support if you need admin access.</p>
              <p className="mt-4 pt-4 border-t">
                <strong>Support:</strong> support@alumniconnect.edu<br />
                <strong>Phone:</strong> +256 XXX XXX XXX
              </p>
            </div>
          </DialogDescription>
        </DialogHeader>
      </DialogContent>
    </Dialog>
  );
}
