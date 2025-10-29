import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { HelpCircle, LogIn, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { createClient, apiRequest } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface AdminLoginFormProps {
  onSuccess: () => void;
  onNeedHelp: () => void;
  onBack: () => void;
}

export function AdminLoginForm({ onSuccess, onNeedHelp, onBack }: AdminLoginFormProps) {
  const [credentials, setCredentials] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!credentials.username || !credentials.password) {
      toast.error('Please enter both username and password');
      return;
    }

    try {
      setLoading(true);

      console.log('Attempting admin login...');

      // Verify admin credentials with backend
      const response = await apiRequest('/admin/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username: credentials.username,
          password: credentials.password
        })
      });

      console.log('Backend response:', response);

      if (response.success || response.token) {
        // Store user data in localStorage for mock/express mode
        if (response.user) {
          localStorage.setItem('currentUser', JSON.stringify(response.user));
        }
        if (response.token) {
          localStorage.setItem('auth_token', response.token);
        }

        console.log('Admin login successful');
        toast.success('Admin login successful!');
        onSuccess();
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error: any) {
      console.error('Admin login error:', error);
      const errorMessage = error?.message || 'Unknown error occurred';
      toast.error('Login failed', {
        description: errorMessage.includes('Request failed') 
          ? 'Unable to connect to server. Please try again.' 
          : 'Invalid admin credentials.'
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Back Button */}
      <button
        onClick={onBack}
        className="absolute top-4 left-4 p-2 hover:bg-gray-100 rounded-full transition-colors z-10"
        aria-label="Go back"
      >
        <ArrowLeft className="w-6 h-6 text-gray-700" />
      </button>

      {/* UCU Logo */}
      <div className="px-6 pt-[108px]">
        <img 
          src={imgUcuResized} 
          alt="Uganda Christian University" 
          className="w-full h-[81px] object-contain"
        />
      </div>

      {/* Header */}
      <div className="px-6 pt-[57px] text-center">
        <h1 className="font-semibold text-[16px] text-black">Login</h1>
        <p className="font-medium text-[14px] text-black mt-[2px]">
          Enter your Admin credentials below
        </p>
      </div>

      {/* Form Fields */}
      <div className="px-6 pt-[27px] space-y-[19px] flex-1">
        {/* Admin Username */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Admin</Label>
          <Input
            placeholder="Admin login"
            value={credentials.username}
            onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
            className="bg-[#dbe9f4] border-[#dbe9f4] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Password */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Password</Label>
          <Input
            type="password"
            placeholder="Admin password"
            value={credentials.password}
            onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="bg-[#dbe9f4] border-[#e0e0e0] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Login Button */}
        <Button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-[40px] rounded-[8px] font-black text-[14px] mt-[5px] flex items-center justify-center gap-[8px]"
        >
          <span>{loading ? 'Logging in...' : 'Log in'}</span>
          <LogIn className="w-8 h-8" strokeWidth={4} />
        </Button>
      </div>

      {/* Help Button */}
      <button
        onClick={onNeedHelp}
        className="fixed bottom-[46px] right-[17px] w-[32px] h-[32px]"
      >
        <HelpCircle className="w-full h-full text-black" strokeWidth={3} />
      </button>

      {/* Home Indicator */}
      <div className="h-[34px] flex items-end justify-center pb-[8px]">
        <div className="w-[134px] h-[5px] bg-black rounded-[100px]" />
      </div>
    </div>
  );
}
