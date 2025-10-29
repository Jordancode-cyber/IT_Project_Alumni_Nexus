import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Users, MessageSquare, Calendar, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HomePageProps {
  onNavigate: (page: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-gradient-to-br from-primary to-[#3A8FD9] text-white">
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="max-w-3xl">
            <h1 className="mb-4 md:mb-6 text-2xl md:text-3xl">Connect. Learn. Grow.</h1>
            <p className="mb-6 md:mb-8 text-base md:text-lg opacity-90">
              Join our mentorship platform connecting students with successful alumni. 
              Get personalized guidance, career insights, and build meaningful connections 
              that shape your future.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
              <Button 
                size="lg" 
                className="bg-white text-primary hover:bg-gray-100 w-full sm:w-auto"
                onClick={() => onNavigate('directory')}
              >
                Find a Mentor
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/10 w-full sm:w-auto"
                onClick={() => onNavigate('feed')}
              >
                View Stories
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-8 md:py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
            <div>
              <div className="text-2xl md:text-4xl mb-1 md:mb-2 text-primary">500+</div>
              <div className="text-xs md:text-base text-muted-foreground">Alumni Mentors</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl mb-1 md:mb-2 text-primary">2,000+</div>
              <div className="text-xs md:text-base text-muted-foreground">Students Helped</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl mb-1 md:mb-2 text-primary">50+</div>
              <div className="text-xs md:text-base text-muted-foreground">Industries</div>
            </div>
            <div>
              <div className="text-2xl md:text-4xl mb-1 md:mb-2 text-primary">95%</div>
              <div className="text-xs md:text-base text-muted-foreground">Satisfaction Rate</div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="mb-2 md:mb-4">How It Works</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Our platform makes it easy to connect with alumni who can guide you through 
            your academic and career journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-blue-600" />
              </div>
              <h3 className="mb-2">Browse Mentors</h3>
              <p className="text-muted-foreground">
                Search our diverse network of alumni across industries and expertise areas.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
                <MessageSquare className="w-6 h-6 text-purple-600" />
              </div>
              <h3 className="mb-2">Connect</h3>
              <p className="text-muted-foreground">
                Send mentorship requests and start meaningful conversations with alumni.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
                <Calendar className="w-6 h-6 text-green-600" />
              </div>
              <h3 className="mb-2">Schedule Sessions</h3>
              <p className="text-muted-foreground">
                Book one-on-one mentoring sessions and attend networking events.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4">
                <Award className="w-6 h-6 text-orange-600" />
              </div>
              <h3 className="mb-2">Grow Together</h3>
              <p className="text-muted-foreground">
                Gain insights, build skills, and achieve your career goals with expert guidance.
              </p>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Success Stories */}
      <div className="bg-muted py-8 md:py-16">
        <div className="container mx-auto px-4">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="mb-4">Success Stories</h2>
            <p className="text-muted-foreground">
              Hear from students who found their path through mentorship
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400"
                    alt="Student"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div>Alex Turner</div>
                    <div className="text-sm text-muted-foreground">CS Student</div>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  "My mentor helped me land an internship at a top tech company. 
                  The guidance on interview prep was invaluable!"
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400"
                    alt="Student"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div>Maya Patel</div>
                    <div className="text-sm text-muted-foreground">Business Major</div>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  "Through this platform, I connected with alumni who helped me 
                  navigate my career path and choose the right opportunities."
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="flex items-center gap-3 mb-4">
                  <ImageWithFallback 
                    src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400"
                    alt="Student"
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <div>James Wilson</div>
                    <div className="text-sm text-muted-foreground">Engineering Student</div>
                  </div>
                </div>
                <p className="text-muted-foreground">
                  "The mentorship I received was life-changing. My mentor's 
                  industry insights opened doors I didn't know existed."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="container mx-auto px-4 py-8 md:py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-2xl p-6 md:p-12 text-center text-white">
          <h2 className="mb-4">Ready to Start Your Journey?</h2>
          <p className="mb-8 text-lg opacity-90 max-w-2xl mx-auto">
            Join thousands of students who are building their future with guidance 
            from experienced alumni mentors.
          </p>
          <Button 
            size="lg" 
            className="bg-white text-blue-600 hover:bg-gray-100"
            onClick={() => onNavigate('directory')}
          >
            Get Started Today
          </Button>
        </div>
      </div>
    </div>
  );
}
