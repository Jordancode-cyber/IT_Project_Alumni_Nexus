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
import { useState } from 'react';
import { Briefcase, GraduationCap } from 'lucide-react';

interface MentorshipRequestDialogProps {
  alumni: Alumni | null;
  open: boolean;
  onClose: () => void;
  onSubmit: (message: string) => void;
}

export function MentorshipRequestDialog({
  alumni,
  open,
  onClose,
  onSubmit
}: MentorshipRequestDialogProps) {
  const [message, setMessage] = useState('');

  const handleSubmit = () => {
    if (message.trim()) {
      onSubmit(message);
      setMessage('');
    }
  };

  if (!alumni) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>Request Mentorship</DialogTitle>
          <DialogDescription>
            Send a personalized message to connect with {alumni.name}
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          {/* Alumni Info */}
          <div className="flex items-start gap-4 p-4 bg-muted rounded-lg">
            <ImageWithFallback 
              src={alumni.avatar} 
              alt={alumni.name}
              className="w-16 h-16 rounded-full object-cover flex-shrink-0"
            />
            <div className="flex-1">
              <h3 className="mb-1">{alumni.name}</h3>
              <p className="text-sm text-muted-foreground mb-2">{alumni.title}</p>
              <div className="flex flex-col gap-1 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Briefcase className="w-3 h-3" />
                  <span>{alumni.company}</span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-3 h-3" />
                  <span>{alumni.major} • Class of {alumni.graduationYear}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div className="space-y-2">
            <Label htmlFor="message">Your Message</Label>
            <Textarea
              id="message"
              placeholder="Introduce yourself and explain what you're hoping to learn or discuss..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={6}
              className="resize-none"
            />
            <p className="text-xs text-muted-foreground">
              Tip: Be specific about your goals and what you admire about this mentor's career path.
            </p>
          </div>

          {/* Suggested Topics */}
          <div className="space-y-2">
            <Label>Suggested Topics</Label>
            <div className="flex flex-wrap gap-2">
              {alumni.expertise.map((topic) => (
                <Button
                  key={topic}
                  variant="outline"
                  size="sm"
                  onClick={() => setMessage(prev => 
                    prev + (prev ? '\n\n' : '') + `I'm interested in learning more about ${topic}.`
                  )}
                >
                  + {topic}
                </Button>
              ))}
            </div>
          </div>
        </div>

        <DialogFooter>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} disabled={!message.trim()}>
            Send Request
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
