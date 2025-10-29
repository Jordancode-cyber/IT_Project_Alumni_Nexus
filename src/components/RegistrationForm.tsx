import { useState } from 'react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { HelpCircle, ArrowLeft } from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { apiRequest } from '../utils/supabase/client';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface RegistrationFormProps {
  onSuccess: () => void;
  onNeedHelp: () => void;
  onBack: () => void;
}

export function RegistrationForm({ onSuccess, onNeedHelp, onBack }: RegistrationFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    registrationNumber: '',
    program: '',
    yearRegistered: '',
    category: '',
    gender: ''
  });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    // Validate all fields
    if (!formData.name || !formData.registrationNumber || !formData.program || 
        !formData.yearRegistered || !formData.category || !formData.gender) {
      toast.error('Please fill in all fields');
      return;
    }

    try {
      setLoading(true);
      
      // Submit registration request to admin
      await apiRequest('/register-student', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      toast.success('Registration submitted!', {
        description: 'Your registration is pending admin approval. You will be notified once approved.'
      });
      
      onSuccess();
    } catch (error) {
      console.error('Registration error:', error);
      toast.error('Registration failed', {
        description: 'Please try again or contact support.'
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
      <div className="px-6 pt-[14px] text-center">
        <h1 className="font-semibold text-[16px] text-black">Register</h1>
        <p className="font-medium text-[14px] text-black mt-[2px]">
          Enter your details below
        </p>
      </div>

      {/* Form Fields */}
      <div className="px-8 pt-[31px] space-y-[19px] flex-1">
        {/* Name */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Name</Label>
          <Input
            placeholder="Enter your full name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="bg-[#dbe9f4] border-[#dbe9f4] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Registration Details */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Registration details</Label>
          <Input
            placeholder="Registration or access number"
            value={formData.registrationNumber}
            onChange={(e) => setFormData({ ...formData, registrationNumber: e.target.value })}
            className="bg-[#dbe9f4] border-[#e0e0e0] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Program */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Program</Label>
          <Input
            placeholder="Ex: Bsc. in Information Technology"
            value={formData.program}
            onChange={(e) => setFormData({ ...formData, program: e.target.value })}
            className="bg-[#dbe9f4] border-[#e0e0e0] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Year Registered */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Year registered</Label>
          <Input
            placeholder="Ex: 2025"
            value={formData.yearRegistered}
            onChange={(e) => setFormData({ ...formData, yearRegistered: e.target.value })}
            className="bg-[#dbe9f4] border-[#e0e0e0] h-[40px] rounded-[8px]"
          />
        </div>

        {/* Category */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Category</Label>
          <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
            <SelectTrigger className="bg-[#dbe9f4] border-[#e0e0e0] h-[40px] rounded-[8px]">
              <SelectValue placeholder="Student/Alumni" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Student">Student</SelectItem>
              <SelectItem value="Alumni">Alumni</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Gender */}
        <div className="space-y-[7px]">
          <Label className="font-bold text-[14px] text-black">Gender</Label>
          <Select value={formData.gender} onValueChange={(value) => setFormData({ ...formData, gender: value })}>
            <SelectTrigger className="bg-[#dbe9f4] border-[#e0e0e0] h-[40px] rounded-[8px]">
              <SelectValue placeholder="Male/Female" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Male">Male</SelectItem>
              <SelectItem value="Female">Female</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Submit Button */}
        <Button
          onClick={handleSubmit}
          disabled={loading}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground h-[40px] rounded-[8px] font-black text-[14px] mt-[15px]"
        >
          {loading ? 'Submitting...' : 'Submit'}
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
