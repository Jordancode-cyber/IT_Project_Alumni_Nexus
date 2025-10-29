import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { HelpCircle, LogIn, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { createClient } from '../utils/supabase/client';
import { projectId, publicAnonKey } from '../utils/supabase/info';
import { apiRequest } from '../utils/supabase/client';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface StudentLoginFormProps {
  onSuccess: () => void;
  onNeedHelp: () => void;
  onBack: () => void;
}

export function StudentLoginForm({ onSuccess, onNeedHelp, onBack }: StudentLoginFormProps) {
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!registrationNumber.trim()) {
      toast.error('Please enter your registration/access number');
      return;
    }

    try {
      setLoading(true);

      // Verify student registration with backend
      const response = await apiRequest('/student-login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${publicAnonKey}`
        },
        body: JSON.stringify({ registrationNumber })
      });

      if (response.approved) {
        // Store user data in localStorage for mock/express mode
        if (response.token) {
          localStorage.setItem('auth_token', response.token);
        }
        
        const userData = {
          email: response.email,
          name: response.name,
          userType: response.category === 'Alumni' ? 'alumni' : 'student',
          category: response.category,
          registrationNumber: registrationNumber,
        };
        localStorage.setItem('currentUser', JSON.stringify(userData));

        toast.success('Login successful!');
        onSuccess();
      } else if (response.status === 'processing') {
        // Account is approved but still in setup period
        const minutes = Math.floor(response.remainingSeconds / 60);
        const seconds = response.remainingSeconds % 60;
        
        toast.info('Account Setup in Progress', {
          description: `Your account was approved and is being set up. Please wait ${minutes}m ${seconds}s before logging in.`,
          duration: 8000,
        });
      } else if (response.status === 'rejected') {
        toast.error('Registration Rejected', {
          description: 'Your registration has been rejected by the admin.'
        });
      } else {
        toast.error('Registration Pending', {
          description: response.message || 'Your registration is still pending admin approval.'
        });
      }
    } catch (error) {
      console.error('Student login error:', error);
      toast.error('Login failed', {
        description: 'Invalid registration number or not approved yet.'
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
      <div className="px-6 pt-[64px] text-center">
        <h1 className="font-semibold text-[16px] text-black">Login</h1>
        <p className="font-medium text-[14px] text-black mt-[2px]">
          Enter your Reg/Access number below
        </p>
      </div>

      {/* Form Fields */}
      <div className="px-6 pt-[48px] space-y-[19px] flex-1">
        {/* Registration Details */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Registration details</Label>
          <Input
            placeholder="Enter your registration/access number"
            value={registrationNumber}
            onChange={(e) => setRegistrationNumber(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleLogin()}
            className="bg-[#dbe9f4] border-[#dbe9f4] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Login Button */}
        <Button
          onClick={handleLogin}
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-[40px] rounded-[8px] font-black text-[14px] mt-[27px] flex items-center justify-center gap-[20px]"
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
