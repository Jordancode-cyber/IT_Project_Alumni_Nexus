/**
 * ADMIN LOGIN DESIGN
 * 
 * Mobile-first admin login form design from Figma
 * 
 * CUSTOMIZATION GUIDE:
 * - Colors: Change primary color, input borders, button colors
 * - Logo: Replace logo image source
 * - Fields: Add/remove username and password fields
 * - Security: Modify password visibility toggle
 * - Button: Change button text, colors, icon
 */

import svgPaths from '../imports/svg-veefmi41y';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface AdminLoginDesignProps {
  logoSrc?: string;
  title?: string;
  subtitle?: string;
  usernameLabel?: string;
  passwordLabel?: string;
  buttonText?: string;
  primaryColor?: string;
  showBackButton?: boolean;
  onLogin?: (username: string, password: string) => void;
  onBack?: () => void;
}

function StatusBar() {
  return (
    <div className="absolute h-[44px] left-0 overflow-clip top-0 w-[375px]">
      {/* Right side icons */}
      <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
          <g>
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
          <g>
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
    <svg width="33" height="32" viewBox="0 0 33 32" fill="none">
      <path d={svgPaths.p8ca0850} fill="white" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" className="text-primary">
      <rect width="64" height="64" rx="12" fill="currentColor" opacity="0.1" />
      <path d="M32 20L24 24V30C24 35 28 39 32 42C36 39 40 35 40 30V24L32 20Z" 
            stroke="currentColor" 
            strokeWidth="2" 
            fill="none" />
    </svg>
  );
}

export function AdminLoginDesign({
  logoSrc = imgUcuResized,
  title = "Admin Login",
  subtitle = "Secure administrative access",
  usernameLabel = "Username",
  passwordLabel = "Password",
  buttonText = "Log in",
  primaryColor = "bg-primary",
  showBackButton = true,
  onLogin,
  onBack
}: AdminLoginDesignProps) {
  return (
    <div className="relative min-h-screen bg-white flex flex-col max-w-[375px] mx-auto">
      {/* Status Bar */}
      <StatusBar />

      {/* Back Button */}
      {showBackButton && <BackButton onClick={onBack} />}

      {/* Logo Section */}
      {/* EDIT: Adjust logo positioning */}
      <div className="px-6 pt-[108px]">
        <img 
          src={logoSrc}
          alt="University Logo"
          className="w-full h-[81px] object-contain"
        />
      </div>

      {/* Header with Shield Icon */}
      {/* EDIT: Change header text and icon */}
      <div className="px-6 pt-12 text-center">
        <div className="flex justify-center mb-4">
          <ShieldIcon />
        </div>
        <h1 className="font-semibold text-[20px] text-black">
          {title}
        </h1>
        <p className="font-medium text-[14px] text-gray-600 mt-2">
          {subtitle}
        </p>
      </div>

      {/* Login Form */}
      <div className="px-6 pt-8 flex-1 space-y-4">
        {/* Username Field */}
        {/* EDIT: Customize input styles */}
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-black">
            {usernameLabel}
          </label>
          <input
            type="text"
            placeholder="Enter admin username"
            className="w-full h-[44px] px-4 rounded-[8px] border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors text-[14px]"
          />
        </div>

        {/* Password Field */}
        {/* EDIT: Add password visibility toggle */}
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-black">
            {passwordLabel}
          </label>
          <div className="relative">
            <input
              type="password"
              placeholder="Enter admin password"
              className="w-full h-[44px] px-4 rounded-[8px] border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors text-[14px]"
            />
            {/* Optional: Add eye icon for password visibility */}
          </div>
        </div>

        {/* Security Notice */}
        {/* EDIT: Add security warnings or help text */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-[8px] p-3 mt-4">
          <p className="text-[12px] text-yellow-800">
            🔒 Admin access is monitored and logged for security
          </p>
        </div>

        {/* Login Button */}
        {/* EDIT: Change button styling */}
        <button
          onClick={() => onLogin?.('', '')}
          className={`w-full ${primaryColor} hover:opacity-90 text-white h-[44px] rounded-[8px] font-semibold text-[14px] mt-6 flex items-center justify-center gap-3 transition-opacity`}
        >
          <span>{buttonText}</span>
          <LoginIcon />
        </button>

        {/* Additional Links */}
        <div className="mt-4 text-center space-y-2">
          <button className="text-[14px] text-primary hover:underline block w-full">
            Forgot password?
          </button>
          <p className="text-[12px] text-gray-500">
            Contact IT support for assistance
          </p>
        </div>
      </div>

      {/* Home Indicator */}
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
 * <AdminLoginDesign />
 * 
 * // Custom branding
 * <AdminLoginDesign
 *   title="Admin Portal"
 *   subtitle="Administrative Dashboard Access"
 *   primaryColor="bg-red-600"
 * />
 * 
 * // With callbacks
 * <AdminLoginDesign
 *   onLogin={(username, password) => console.log('Login attempt')}
 *   onBack={() => console.log('Back clicked')}
 * />
 */
