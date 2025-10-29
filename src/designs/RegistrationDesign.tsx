/**
 * REGISTRATION FORM DESIGN
 * 
 * Mobile-first registration form design from Figma
 * 
 * CUSTOMIZATION GUIDE:
 * - Colors: Modify color classes (bg-primary, text-primary, etc.)
 * - Spacing: Adjust padding/margin values (p-6, mt-4, etc.)
 * - Fonts: Change font sizes and weights
 * - Logo: Replace imgUcuResized import
 * - Input styles: Modify input components in form fields
 */

import svgPaths from '../imports/svg-5555oudjwx';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface RegistrationDesignProps {
  /** Logo image source */
  logoSrc?: string;
  /** Form title */
  title?: string;
  /** Form subtitle */
  subtitle?: string;
  /** Primary color (Tailwind class) */
  primaryColor?: string;
  /** Button text */
  buttonText?: string;
  /** Show back button */
  showBackButton?: boolean;
  /** Callback functions */
  onSubmit?: () => void;
  onBack?: () => void;
}

function StatusBarIcons() {
  return (
    <>
      {/* Battery, WiFi, Signal Icons */}
      <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
          <g id="Right Side">
            <g id="Battery">
              <path d={svgPaths.p284dc240} fill="black" id="Rectangle" opacity="0.35" stroke="black" />
              <path d={svgPaths.p3b01f0e0} fill="black" opacity="0.4" />
              <path d={svgPaths.p11b4bf10} fill="black" />
            </g>
            <path d={svgPaths.pc434800} fill="black" />
            <path d={svgPaths.p28a9ed00} fill="black" />
          </g>
        </svg>
      </div>
      {/* Time Display */}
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
    </>
  );
}

function BackButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="absolute left-[14px] top-[57px] flex h-[44px] w-[44px] items-center justify-center rounded-full hover:bg-gray-100 transition-colors"
      aria-label="Go back"
    >
      {/* EDIT: Change arrow icon or color */}
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
      </svg>
    </button>
  );
}

function LogoSection({ logoSrc = imgUcuResized }: { logoSrc?: string }) {
  return (
    <div className="px-6 pt-[108px]">
      {/* EDIT: Adjust logo size and positioning */}
      <img 
        src={logoSrc}
        alt="University Logo"
        className="w-full h-[81px] object-contain"
      />
    </div>
  );
}

function FormHeader({ title, subtitle }: { title?: string; subtitle?: string }) {
  return (
    <div className="px-6 pt-12 text-center">
      {/* EDIT: Change header text styles */}
      <h1 className="font-semibold text-[20px] text-black">
        {title || "Registration"}
      </h1>
      <p className="font-medium text-[14px] text-gray-600 mt-2">
        {subtitle || "Fill in your details to register"}
      </p>
    </div>
  );
}

function FormField({ label, placeholder, type = "text" }: { label: string; placeholder: string; type?: string }) {
  return (
    <div className="space-y-2">
      {/* EDIT: Customize label styles */}
      <label className="text-[14px] font-medium text-black">
        {label}
      </label>
      {/* EDIT: Customize input styles, borders, focus states */}
      <input
        type={type}
        placeholder={placeholder}
        className="w-full h-[44px] px-4 rounded-[8px] border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors text-[14px]"
      />
    </div>
  );
}

function SubmitButton({ text, onClick, primaryColor }: { text?: string; onClick?: () => void; primaryColor?: string }) {
  return (
    <button
      onClick={onClick}
      className={`w-full ${primaryColor || 'bg-primary'} hover:opacity-90 text-white h-[44px] rounded-[8px] font-semibold text-[14px] transition-opacity`}
    >
      {text || "Submit"}
    </button>
  );
}

function HomeIndicator() {
  return (
    <div className="h-[34px] flex items-end justify-center pb-[8px]">
      {/* EDIT: Customize home indicator */}
      <div className="w-[134px] h-[5px] bg-black rounded-[100px]" />
    </div>
  );
}

export function RegistrationDesign({
  logoSrc,
  title,
  subtitle,
  primaryColor = "bg-primary",
  buttonText = "Submit",
  showBackButton = true,
  onSubmit,
  onBack
}: RegistrationDesignProps) {
  return (
    <div className="relative min-h-screen bg-white flex flex-col max-w-[375px] mx-auto">
      {/* Status Bar */}
      <div className="relative h-[44px] w-full">
        <StatusBarIcons />
      </div>

      {/* Back Button */}
      {showBackButton && <BackButton onClick={onBack} />}

      {/* Logo */}
      <LogoSection logoSrc={logoSrc} />

      {/* Header */}
      <FormHeader title={title} subtitle={subtitle} />

      {/* Form Fields */}
      <div className="px-6 pt-8 space-y-4 flex-1">
        {/* EDIT: Add, remove, or customize form fields */}
        <FormField label="Full Name" placeholder="Enter your full name" />
        <FormField label="Email" placeholder="your.email@example.com" type="email" />
        <FormField label="Registration Number" placeholder="2024/XXX/XXXX" />
        <FormField label="Phone Number" placeholder="+256 XXX XXX XXX" type="tel" />
        
        {/* Category Selection */}
        <div className="space-y-2">
          <label className="text-[14px] font-medium text-black">Category</label>
          <select className="w-full h-[44px] px-4 rounded-[8px] border-2 border-gray-200 focus:border-primary focus:outline-none transition-colors text-[14px]">
            <option>Select category</option>
            <option>Student</option>
            <option>Alumni</option>
          </select>
        </div>
      </div>

      {/* Submit Button */}
      <div className="px-6 pb-6 pt-4">
        <SubmitButton text={buttonText} onClick={onSubmit} primaryColor={primaryColor} />
      </div>

      {/* Home Indicator */}
      <HomeIndicator />
    </div>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * // Default design
 * <RegistrationDesign />
 * 
 * // Custom branding
 * <RegistrationDesign 
 *   title="Join AlumniConnect"
 *   subtitle="Create your account"
 *   primaryColor="bg-blue-600"
 *   buttonText="Create Account"
 * />
 * 
 * // With callbacks
 * <RegistrationDesign
 *   onSubmit={() => console.log('Form submitted')}
 *   onBack={() => console.log('Back clicked')}
 * />
 */
