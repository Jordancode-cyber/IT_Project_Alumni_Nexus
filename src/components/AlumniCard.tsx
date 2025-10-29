import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { MapPin, Briefcase, GraduationCap, MessageSquare } from 'lucide-react';
import { Alumni } from '../types';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface AlumniCardProps {
  alumni: Alumni;
  onConnect: (alumni: Alumni) => void;
}

export function AlumniCard({ alumni, onConnect }: AlumniCardProps) {
  const availabilityColors = {
    Available: 'bg-green-100 text-green-700 border-green-300',
    Limited: 'bg-yellow-100 text-yellow-700 border-yellow-300',
    Busy: 'bg-red-100 text-red-700 border-red-300'
  };

  return (
    <Card className="h-full flex flex-col hover:shadow-lg transition-shadow active:scale-[0.98]">
      <CardContent className="pt-4 md:pt-6 flex-1">
        <div className="flex items-start gap-3 md:gap-4 mb-4">
          <ImageWithFallback 
            src={alumni.avatar} 
            alt={alumni.name}
            className="w-14 h-14 md:w-16 md:h-16 rounded-full object-cover flex-shrink-0"
          />
          <div className="flex-1 min-w-0">
            <h3 className="mb-1 truncate text-base md:text-lg">{alumni.name}</h3>
            <p className="text-xs md:text-sm text-muted-foreground truncate">{alumni.title}</p>
            <div className="flex items-center gap-1 text-xs md:text-sm text-muted-foreground mt-1">
              <Briefcase className="w-3 h-3" />
              <span className="truncate">{alumni.company}</span>
            </div>
          </div>
        </div>

        <div className="space-y-2 md:space-y-3 mb-3 md:mb-4">
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <GraduationCap className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground truncate">{alumni.major} • {alumni.graduationYear}</span>
          </div>
          <div className="flex items-center gap-2 text-xs md:text-sm">
            <MapPin className="w-3 h-3 md:w-4 md:h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground truncate">{alumni.location}</span>
          </div>
        </div>

        <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 line-clamp-2 md:line-clamp-3">
          {alumni.bio}
        </p>

        <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
          {alumni.expertise.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
        </div>

        <Badge 
          variant="outline" 
          className={`${availabilityColors[alumni.availability]}`}
        >
          {alumni.availability}
        </Badge>
      </CardContent>

      <CardFooter className="pt-0 pb-4 md:pb-6">
        <Button 
          className="w-full h-11 md:h-10 touch-manipulation" 
          onClick={() => onConnect(alumni)}
        >
          <MessageSquare className="w-4 h-4 mr-2" />
          <span className="text-sm md:text-base">Request Mentorship</span>
        </Button>
      </CardFooter>
    </Card>
  );
}
