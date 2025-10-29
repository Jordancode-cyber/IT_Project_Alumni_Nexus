/**
 * STUDENT LOGIN DESIGN
 * 
 * Mobile-first student/alumni login form design from Figma
 * 
 * CUSTOMIZATION GUIDE:
 * - Colors: Change primary color, input borders, button colors
 * - Logo: Replace logo image source
 * - Input fields: Modify input styles, placeholders, labels
 * - Button: Change button text, colors, icon
 * - Layout: Adjust spacing, padding, and positioning
 */

import svgPaths from '../imports/svg-no6n268024';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface StudentLoginDesignProps {
  logoSrc?: string;
  title?: string;
  subtitle?: string;
  inputLabel?: string;
  inputPlaceholder?: string;
  buttonText?: string;
  primaryColor?: string;
  showBackButton?: boolean;
  onLogin?: (value: string) => void;
  onBack?: () => void;
}

function StatusBar() {
  return (
    <div className="absolute h-[44px] left-0 overflow-clip top-0 w-[375px]">
      {/* Right side icons (battery, signal, wifi) */}
      <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
          <g id="Right Side">
            <g id="Battery">
              <path d={svgPaths.p284dc240} fill="black" opacity="0.35" stroke="black" />
              <path d={svgPaths.p3b01f0e0} fill="black" opacity="0.4" />
              <path d={svgPaths.p11b4bf10} fill="black" />
            </g>
            <path d={svgPaths.pc434800} fill="black" />
            <path d={svgPaths.p28a9ed00} fill="black" />
          </g>
        </svg>
      </div>
      {/* Time */}
      <div className="absolute h-[21px] left-[21px] top-[12px] w-[54px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 21">
          <g id="Time">
            <path d={svgPaths.p24372f50} fill="black" />
            <path d={svgPaths.p3aa84e00} fill="black" />
            <path d={svgPaths.p2e6b3780} fill="black" />
            <path d={svgPaths.p12b0b900} fill="black" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function BackButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-[14px] top-[57px] flex h-[44px] w-[44px] items-center justify-center rounded-full hover:bg-gray-100 transition-colors z-10"
      aria-label="Go back"
    >
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    </button>
  );
}

function LoginIcon() {
  return (
    <svg width="33" height="32" viewBox="0 0 33 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d={svgPaths.p8ca0850} fill="white" />
    </svg>
  );
}

export function StudentLoginDesign({
  logoSrc = imgUcuResized,
  title = "Student/Alumni Login",
  subtitle = "Enter your registration or access number",
  inputLabel = "Registration/Access Number",
  inputPlaceholder = "e.g., 2024/XXX/XXXX",
  buttonText = "Log in",
  primaryColor = "bg-primary",
  showBackButton = true,
  onLogin,
  onBack
}: StudentLoginDesignProps) {
  return (
    <div className="relative min-h-screen bg-white flex flex-col max-w-[375px] mx-auto">
      {/* EDIT: Remove or customize status bar */}
      <StatusBar />

      {/* EDIT: Remove or customize back button */}
      {showBackButton && <BackButton onClick={onBack} />}

      {/* Logo Section */}
      {/* EDIT: Adjust logo size and positioning */}
      <div className="px-6 pt-[108px]">
        <img 
          src={logoSrc}
          alt="University Logo"
          className="w-full h-[81px] object-contain"
        />
      </div>

      {/* Header */}
      {/* EDIT: Change title and subtitle text styles */}
      <div className="px-6 pt-12 text-center">
        <h1 className="font-semibold text-[20px] text-black">
          {title}
        </h1>
        <p className="font-medium text-[14px] text-gray-600 mt-2">
          {subtitle}
        </p>
      </div>

      {/* Login Form */}
      <div className="px-6 pt-12 flex-1">
        {/* Input Field */}
        {/* EDIT: Customize input styles, borders, focus states */}
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-black">
            {inputLabel}
          </label>
          <input
            type="text"
            placeholder={inputPlaceholder}
            className="w-full h-[44px] px-4 rounded-[8px] border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors text-[14px]"
          />
        </div>

        {/* Help Text */}
        {/* EDIT: Add or remove helper text */}
        <p className="text-[12px] text-gray-500 mt-2">
          Use the number provided after your registration was approved
        </p>

        {/* Login Button */}
        {/* EDIT: Change button color, text, icon, or size */}
        <button
          onClick={() => onLogin?.('')}
          className={`w-full ${primaryColor} hover:opacity-90 text-white h-[44px] rounded-[8px] font-semibold text-[14px] mt-8 flex items-center justify-center gap-3 transition-opacity`}
        >
          <span>{buttonText}</span>
          <LoginIcon />
        </button>

        {/* Additional Links */}
        {/* EDIT: Add forgot password, help links, etc. */}
        <div className="mt-6 text-center">
          <button className="text-[14px] text-primary hover:underline">
            Need help logging in?
          </button>
        </div>
      </div>

      {/* Home Indicator */}
      {/* EDIT: Customize or remove home indicator */}
      <div className="h-[34px] flex items-end justify-center pb-[8px]">
        <div className="w-[134px] h-[5px] bg-black rounded-[100px]" />
      </div>
    </div>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * // Default design
 * <StudentLoginDesign />
 * 
 * // Custom branding
 * <StudentLoginDesign
 *   title="Welcome Back"
 *   subtitle="Login to continue"
 *   primaryColor="bg-blue-600"
 *   buttonText="Sign In"
 * />
 * 
 * // With callbacks
 * <StudentLoginDesign
 *   onLogin={(value) => console.log('Login with:', value)}
 *   onBack={() => console.log('Back clicked')}
 * />
 * 
 * // Without back button
 * <StudentLoginDesign showBackButton={false} />
 */
