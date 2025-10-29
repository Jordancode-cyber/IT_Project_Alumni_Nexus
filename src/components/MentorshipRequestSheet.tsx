import { useState } from 'react';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from './ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Alumni } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Briefcase, GraduationCap } from 'lucide-react';
import { useMediaQuery } from './ui/use-mobile';

interface MentorshipRequestSheetProps {
  alumni: Alumni | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (message: string) => void;
}

export function MentorshipRequestSheet({
  alumni,
  open,
  onClose,
  onSubmit
}: MentorshipRequestSheetProps) {
  const [message, setMessage] = useState('');
  const isMobile = useMediaQuery('(max-width: 768px)');

  const handleSubmit = () => {
    if (message.trim()) {
      onSubmit(message);
      setMessage('');
    }
  };

  if (!alumni) return null;

  const content = (
    <>
      {/* Alumni Info */}
      <div className="flex items-start gap-3 md:gap-4 p-3 md:p-4 bg-muted rounded-lg">
        <ImageWithFallback 
          src={alumni.avatar} 
          alt={alumni.name}
          className="w-12 h-12 md:w-16 md:h-16 rounded-full object-cover flex-shrink-0"
        />
        <div className="flex-1 min-w-0">
          <h3 className="mb-1 text-sm md:text-base">{alumni.name}</h3>
          <p className="text-xs md:text-sm text-muted-foreground mb-2 truncate">{alumni.title}</p>
          <div className="flex flex-col gap-1 text-xs md:text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <Briefcase className="w-3 h-3" />
              <span className="truncate">{alumni.company}</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-3 h-3" />
              <span className="truncate">{alumni.major} • {alumni.graduationYear}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Message Input */}
      <div className="space-y-2">
        <Label htmlFor="message" className="text-sm md:text-base">Your Message</Label>
        <Textarea
          id="message"
          placeholder="Introduce yourself and explain what you're hoping to learn..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={6}
          className="resize-none text-sm md:text-base"
        />
        <p className="text-xs text-muted-foreground">
          💡 Be specific about your goals and why you're interested in their background
        </p>
      </div>

      {/* Suggested Topics */}
      <div className="space-y-2">
        <Label className="text-sm md:text-base">Suggested Topics</Label>
        <div className="flex flex-wrap gap-2">
          {alumni.expertise.map((topic) => (
            <Button
              key={topic}
              variant="outline"
              size="sm"
              className="text-xs md:text-sm"
              onClick={() => setMessage(prev => 
                prev + (prev ? '\n\n' : '') + `I'm interested in learning more about ${topic}.`
              )}
            >
              + {topic}
            </Button>
          ))}
        </div>
      </div>
    </>
  );

  const footer = (
    <>
      <Button variant="outline" onClick={onClose} className="flex-1">
        Cancel
      </Button>
      <Button onClick={handleSubmit} disabled={!message.trim()} className="flex-1">
        Send Request
      </Button>
    </>
  );

  if (isMobile) {
    return (
      <Sheet open={open} onOpenChange={onClose}>
        <SheetContent side="bottom" className="h-[90vh]" aria-describedby="mentorship-request-description">
          <SheetHeader>
            <SheetTitle>Request Mentorship</SheetTitle>
            <SheetDescription id="mentorship-request-description">
              Send a personalized message to {alumni.name}
            </SheetDescription>
          </SheetHeader>
          
          <div className="py-6 space-y-4 overflow-y-auto max-h-[calc(90vh-180px)]">
            {content}
          </div>

          <SheetFooter className="flex-row gap-2">
            {footer}
          </SheetFooter>
        </SheetContent>
      </Sheet>
    );
  }

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl" aria-describedby="mentorship-request-description-desktop">
        <DialogHeader>
          <DialogTitle>Request Mentorship</DialogTitle>
          <DialogDescription id="mentorship-request-description-desktop">
            Send a personalized message to connect with {alumni.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {content}
        </div>

        <DialogFooter>
          {footer}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
