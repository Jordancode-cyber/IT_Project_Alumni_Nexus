import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  GraduationCap, 
  Users, 
  Calendar, 
  MessageSquare,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

interface WelcomeDialogProps {
  open: boolean;
  onClose: () => void;
  onGetStarted: () => void;
}

export function WelcomeDialog({ open, onClose, onGetStarted }: WelcomeDialogProps) {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1);
    } else {
      onGetStarted();
      onClose();
    }
  };

  const handleSkip = () => {
    onClose();
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <div className="flex items-center gap-2 mb-2">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-white" />
            </div>
            <DialogTitle>Welcome to AlumniConnect!</DialogTitle>
          </div>
          <DialogDescription>
            Your mentorship journey starts here
          </DialogDescription>
        </DialogHeader>

        <div className="py-6">
          {/* Progress Indicator */}
          <div className="flex justify-center gap-2 mb-8">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-2 w-16 rounded-full ${
                  s === step ? 'bg-primary' : s < step ? 'bg-primary/50' : 'bg-muted'
                }`}
              />
            ))}
          </div>

          {/* Step 1: Browse Mentors */}
          {step === 1 && (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <Users className="w-10 h-10 text-blue-600" />
              </div>
              <h3>Discover Your Mentor</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Browse our directory of 500+ successful alumni across 50+ industries. 
                Filter by expertise, major, company, and availability to find the perfect mentor.
              </p>
              <div className="flex flex-wrap justify-center gap-2 pt-4">
                <Badge variant="secondary">Software Engineering</Badge>
                <Badge variant="secondary">Product Management</Badge>
                <Badge variant="secondary">Design</Badge>
                <Badge variant="secondary">Finance</Badge>
                <Badge variant="secondary">Marketing</Badge>
              </div>
            </div>
          )}

          {/* Step 2: Connect */}
          {step === 2 && (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-purple-100 rounded-full flex items-center justify-center mb-4">
                <MessageSquare className="w-10 h-10 text-purple-600" />
              </div>
              <h3>Request Mentorship</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Send personalized mentorship requests explaining your goals and what you 
                hope to learn. Alumni will review and respond to your requests.
              </p>
              <div className="bg-muted p-4 rounded-lg text-left max-w-md mx-auto mt-4">
                <p className="text-sm mb-2">💡 <strong>Pro Tip:</strong></p>
                <p className="text-sm text-muted-foreground">
                  Be specific about your career goals and why you're interested in their 
                  background. Thoughtful requests get better responses!
                </p>
              </div>
            </div>
          )}

          {/* Step 3: Schedule & Meet */}
          {step === 3 && (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 mx-auto bg-green-100 rounded-full flex items-center justify-center mb-4">
                <Calendar className="w-10 h-10 text-green-600" />
              </div>
              <h3>Schedule Sessions</h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Once accepted, schedule one-on-one sessions with your mentors. 
                Use the built-in calendar to manage all your meetings in one place.
              </p>
              <div className="grid grid-cols-3 gap-4 max-w-md mx-auto mt-6">
                <div className="p-3 border rounded-lg">
                  <Calendar className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-xs">Pick Date & Time</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <MessageSquare className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-xs">Add Agenda</p>
                </div>
                <div className="p-3 border rounded-lg">
                  <CheckCircle className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <p className="text-xs">Join Meeting</p>
                </div>
              </div>
            </div>
          )}
        </div>

        <DialogFooter className="flex justify-between">
          <Button variant="ghost" onClick={handleSkip}>
            Skip Tutorial
          </Button>
          <Button onClick={handleNext}>
            {step < totalSteps ? (
              <>
                Next
                <ArrowRight className="w-4 h-4 ml-2" />
              </>
            ) : (
              'Get Started'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
