import { Badge } from './ui/badge';
import { Database, Zap } from 'lucide-react';

// Read from environment variable
const BACKEND_MODE: 'mock' | 'production' = 
  (typeof import.meta !== 'undefined' && import.meta.env?.VITE_BACKEND_MODE as 'mock' | 'production') || 'production';

const API_URL = (typeof import.meta !== 'undefined' && import.meta.env?.VITE_API_URL) || 'http://localhost:5001/api';

export function BackendStatusBadge() {
  const config = {
    mock: {
      label: 'Mock Mode',
      icon: Zap,
      variant: 'secondary' as const,
      description: 'Demo mode - No backend needed',
      color: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    },
    production: {
      label: 'Production',
      icon: Database,
      variant: 'default' as const,
      description: `Express + MongoDB`,
      color: 'bg-green-100 text-green-800 border-green-300',
    },
  };

  const current = config[BACKEND_MODE];
  const Icon = current.icon;

  return (
    <div className="fixed bottom-4 left-4 z-50">
      <Badge 
        variant={current.variant} 
        className={`flex items-center gap-2 px-3 py-2 shadow-lg border-2 ${current.color}`}
      >
        <Icon className="w-4 h-4" />
        <div className="flex flex-col items-start">
          <span className="text-xs font-semibold">{current.label}</span>
          <span className="text-[10px] opacity-80">{current.description}</span>
        </div>
      </Badge>
    </div>
  );
}
