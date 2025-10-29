import { useState, useEffect } from 'react';

export function useAuth() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check for stored user data (works with mock, express, or supabase)
    const checkAuth = () => {
      const storedUser = localStorage.getItem('currentUser');
      const token = localStorage.getItem('auth_token');
      
      if (storedUser && token) {
        try {
          setUser(JSON.parse(storedUser));
        } catch (e) {
          console.error('Error parsing stored user:', e);
          localStorage.removeItem('currentUser');
          localStorage.removeItem('auth_token');
        }
      }
      setLoading(false);
    };

    checkAuth();

    // Listen for storage changes (for multi-tab support)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'currentUser' || e.key === 'auth_token') {
        checkAuth();
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  const signOut = async () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('auth_token');
    setUser(null);
  };

  return { user, loading, signOut };
}
