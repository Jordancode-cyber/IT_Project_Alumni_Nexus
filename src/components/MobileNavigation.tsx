import { Button } from './ui/button';
import { Home, Users, LayoutDashboard, Calendar, User, Rss } from 'lucide-react';

interface MobileNavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  isAuthenticated: boolean;
  onAuthClick?: () => void;
}

export function MobileNavigation({ currentPage, onNavigate, isAuthenticated, onAuthClick }: MobileNavigationProps) {
  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'feed', label: 'Feed', icon: Rss },
    { id: 'directory', label: 'Mentors', icon: Users },
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard, requiresAuth: true },
    { id: 'profile', label: 'Profile', icon: User, isProfile: true },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t md:hidden">
      <div className="flex items-center justify-around h-16 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          const isDisabled = item.requiresAuth && !isAuthenticated;
          
          return (
            <button
              key={item.id}
              onClick={() => {
                if (isDisabled) return;
                if (item.isProfile && !isAuthenticated && onAuthClick) {
                  onAuthClick();
                } else {
                  onNavigate(item.id);
                }
              }}
              disabled={isDisabled}
              className={`flex flex-col items-center justify-center flex-1 h-full gap-1 transition-colors ${
                isActive
                  ? 'text-primary'
                  : isDisabled
                  ? 'text-muted-foreground/40'
                  : 'text-muted-foreground'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'fill-primary' : ''}`} />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
