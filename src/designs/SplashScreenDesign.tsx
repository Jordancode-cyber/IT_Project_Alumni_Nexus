/**
 * SPLASH SCREEN DESIGN
 * 
 * Editable splash screen with UCU logo and status bar
 * 
 * CUSTOMIZATION GUIDE:
 * - Logo: Change `imgUcuResized` import or replace with your own
 * - Background: Modify `bg-white` class on main container
 * - Status bar icons: Edit SVG paths in StatusBar component
 * - Home indicator: Adjust size/color in HomeIndicator component
 */

import svgPaths from '../imports/svg-hrx05pdudr';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface SplashScreenDesignProps {
  /** Logo image URL - replace with your own */
  logoSrc?: string;
  /** Logo alt text */
  logoAlt?: string;
  /** Background color class */
  bgColor?: string;
  /** Show status bar */
  showStatusBar?: boolean;
  /** Show home indicator */
  showHomeIndicator?: boolean;
}

function HomeIndicator() {
  return (
    <div className="absolute bottom-0 h-[34px] left-1/2 translate-x-[-50%] w-[375px]" data-name="Home Indicator">
      {/* EDIT: Change home indicator color, size, or border-radius */}
      <div 
        className="absolute bg-black bottom-[8px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] translate-x-[-50%] w-[134px]" 
        data-name="Home Indicator" 
      />
    </div>
  );
}

function RightSide() {
  return (
    <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]" data-name="Right Side">
      {/* EDIT: Modify SVG fill colors or remove specific indicators */}
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
        <g id="Right Side">
          <g id="Battery">
            <path d={svgPaths.p284dc240} fill="black" id="Rectangle" opacity="0.35" stroke="black" />
            <path d={svgPaths.p3b01f0e0} fill="black" id="Combined Shape" opacity="0.4" />
            <path d={svgPaths.p11b4bf10} fill="black" id="Rectangle_2" />
          </g>
          <path d={svgPaths.pc434800} fill="black" id="Wifi" />
          <path d={svgPaths.p28a9ed00} fill="black" id="Mobile Signal" />
        </g>
      </svg>
    </div>
  );
}

function Time() {
  return (
    <div className="absolute h-[21px] left-[21px] top-[12px] w-[54px]" data-name="Time">
      {/* EDIT: Change time display color */}
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 21">
        <g id="Time">
          <g id="9:41">
            <path d={svgPaths.p24372f50} fill="black" />
            <path d={svgPaths.p3aa84e00} fill="black" />
            <path d={svgPaths.p2e6b3780} fill="black" />
            <path d={svgPaths.p12b0b900} fill="black" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute h-[44px] left-0 overflow-clip top-0 w-[375px]" data-name="Status Bar">
      <RightSide />
      <Time />
    </div>
  );
}

export function SplashScreenDesign({ 
  logoSrc = imgUcuResized,
  logoAlt = "Uganda Christian University",
  bgColor = "bg-white",
  showStatusBar = true,
  showHomeIndicator = true
}: SplashScreenDesignProps) {
  return (
    <div 
      className={`relative w-full h-screen max-w-[375px] mx-auto ${bgColor}`}
      data-name="Splash Screen Design"
    >
      {/* EDIT: Remove or modify status bar */}
      {showStatusBar && <StatusBar />}
      
      {/* EDIT: Adjust logo position, size, or add animations */}
      <div className="absolute h-[81px] left-1/2 top-[calc(50%+0.5px)] translate-x-[-50%] translate-y-[-50%] w-[323px]" data-name="Logo Container">
        <img 
          alt={logoAlt}
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" 
          src={logoSrc}
        />
      </div>

      {/* EDIT: Remove or modify home indicator */}
      {showHomeIndicator && <HomeIndicator />}
    </div>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * // Default design
 * <SplashScreenDesign />
 * 
 * // Custom logo
 * <SplashScreenDesign logoSrc="/path/to/logo.png" />
 * 
 * // Different background
 * <SplashScreenDesign bgColor="bg-primary" />
 * 
 * // Without status bar
 * <SplashScreenDesign showStatusBar={false} />
 */
