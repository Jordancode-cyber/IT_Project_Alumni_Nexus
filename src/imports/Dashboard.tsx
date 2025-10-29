import svgPaths from "./svg-ggaewwuc4j";
import imgProfileImage from "figma:asset/53061a5ebd6f2d5cd3890e36f5878307a7982428.png";

function IconMenu() {
  return (
    <div className="absolute inset-[28.57%_89.33%_28.57%_4.27%]" data-name="Icon/Menu">
      <div className="absolute h-[1.8px] left-[3.1px] top-[5.1px] w-[17.8px]" data-name="Line">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 2">
          <path clipRule="evenodd" d={svgPaths.pb6d8500} fill="var(--fill-0, black)" fillRule="evenodd" id="Line" />
        </svg>
      </div>
      <div className="absolute h-[1.8px] left-[3.1px] top-[11.1px] w-[14px]" data-name="Line">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 14 2">
          <path clipRule="evenodd" d={svgPaths.p2aedb080} fill="var(--fill-0, black)" fillRule="evenodd" id="Line" />
        </svg>
      </div>
      <div className="absolute h-[1.8px] left-[3.1px] top-[17.1px] w-[17.8px]" data-name="Line">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 2">
          <path clipRule="evenodd" d={svgPaths.pb6d8500} fill="var(--fill-0, black)" fillRule="evenodd" id="Line" />
        </svg>
      </div>
    </div>
  );
}

function Icon3PtBell() {
  return (
    <div className="absolute left-[301px] size-[24px] top-[17px]" data-name="Icon_3pt/Bell">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon_3pt/Bell">
          <path d={svgPaths.p27eac080} fill="var(--fill-0, black)" id="bell" />
        </g>
      </svg>
    </div>
  );
}

function Header() {
  return (
    <div className="absolute h-[56px] left-0 top-[44px] w-[375px]" data-name="Header">
      <div className="absolute left-[335px] size-[24px] top-[16px]" data-name="Profile Image">
        <img alt="" className="block max-w-none size-full" height="24" src={imgProfileImage} width="24" />
      </div>
      <IconMenu />
      <Icon3PtBell />
      <div className="absolute flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] left-[135px] not-italic text-[20px] text-black text-nowrap top-[30px] tracking-[-0.4px] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Dashboard</p>
      </div>
    </div>
  );
}

function IconHome() {
  return (
    <div className="absolute left-[26px] size-[24px] top-[12px]" data-name="Icon/Home">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_36_311)" id="Icon/Home">
          <path d={svgPaths.p2f319d00} fill="var(--fill-0, black)" id="Subtract" />
        </g>
        <defs>
          <clipPath id="clip0_36_311">
            <rect fill="white" height="24" width="24" />
          </clipPath>
        </defs>
      </svg>
    </div>
  );
}

function IconTabDiscover() {
  return (
    <div className="absolute left-[168px] size-[24px] top-[13px]" data-name="Icon_Tab/Discover">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon_Tab/Discover">
          <g id="discover">
            <path clipRule="evenodd" d={svgPaths.p21a51c80} fill="black" fillRule="evenodd" />
            <path clipRule="evenodd" d={svgPaths.p18d3300} fill="black" fillRule="evenodd" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function TabBarItem() {
  return (
    <div className="absolute h-[50px] left-[calc(50%-142px)] top-0 translate-x-[-50%] w-[75px]" data-name="Tab Bar Item">
      <IconHome />
      <IconTabDiscover />
    </div>
  );
}

function Settings() {
  return (
    <div className="absolute h-[50px] left-[313px] top-0 w-[75px]" data-name="Settings">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 75 50">
        <g id="Settings" opacity="0.75"></g>
      </svg>
    </div>
  );
}

function Settings1() {
  return (
    <div className="absolute left-[313px] size-[24px] top-[14px]" data-name="settings">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="settings">
          <path d={svgPaths.pe21b600} fill="var(--fill-0, #1D1B20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function Tabs() {
  return (
    <div className="absolute h-[49px] left-0 overflow-clip right-0 top-0" data-name="Tabs">
      <TabBarItem />
      <Settings />
      <Settings1 />
    </div>
  );
}

function HomeIndicator() {
  return (
    <div className="absolute bottom-[8px] contents left-[calc(50%+1.5px)] translate-x-[-50%]" data-name="Home Indicator">
      <div className="absolute bg-black bottom-[8px] h-[5px] left-[calc(50%+1.5px)] rounded-[100px] translate-x-[-50%] w-[134px]" data-name="Home Indicator" />
    </div>
  );
}

function TabBar() {
  return (
    <div className="absolute backdrop-blur-[10px] backdrop-filter bg-white bottom-0 h-[83px] left-[calc(50%+2px)] shadow-[0px_-0.5px_0px_0px_rgba(0,0,0,0.1)] translate-x-[-50%] w-[375px]" data-name="Tab Bar">
      <Tabs />
      <HomeIndicator />
    </div>
  );
}

function RightSide() {
  return (
    <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]" data-name="Right Side">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
        <g id="Right Side">
          <g id="Battery">
            <path d={svgPaths.p284dc240} id="Rectangle" opacity="0.35" stroke="var(--stroke-0, black)" />
            <path d={svgPaths.p3b01f0e0} fill="var(--fill-0, black)" id="Combined Shape" opacity="0.4" />
            <path d={svgPaths.p11b4bf10} fill="var(--fill-0, black)" id="Rectangle_2" />
          </g>
          <path d={svgPaths.pc434800} fill="var(--fill-0, black)" id="Wifi" />
          <path d={svgPaths.p28a9ed00} fill="var(--fill-0, black)" id="Mobile Signal" />
        </g>
      </svg>
    </div>
  );
}

function Time() {
  return (
    <div className="absolute h-[21px] left-[21px] top-[12px] w-[54px]" data-name="Time">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 21">
        <g id="Time">
          <g id="9:41">
            <path d={svgPaths.p24372f50} fill="var(--fill-0, black)" />
            <path d={svgPaths.p3aa84e00} fill="var(--fill-0, black)" />
            <path d={svgPaths.p2e6b3780} fill="var(--fill-0, black)" />
            <path d={svgPaths.p12b0b900} fill="var(--fill-0, black)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function LeftSide() {
  return (
    <div className="absolute contents left-[21px] top-[12px]" data-name="Left Side">
      <Time />
    </div>
  );
}

function StatusBar() {
  return (
    <div className="absolute h-[44px] left-0 overflow-clip top-0 w-[375px]" data-name="Status Bar">
      <RightSide />
      <LeftSide />
    </div>
  );
}

function Group() {
  return (
    <div className="relative size-[20px]">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
        <g id="Group 123201">
          <circle cx="10" cy="10" fill="var(--fill-0, white)" id="Ellipse 160" r="10" />
          <g id="Icon/Chevron_Right_Slim_LTR">
            <path d={svgPaths.p3c73f180} fill="var(--fill-0, black)" id="chevron_right_slim" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function Frame() {
  return (
    <div className="content-stretch flex items-start justify-between overflow-clip relative shrink-0 w-full">
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons">
        <div className="absolute flex inset-[18.75%_36.36%_18.75%_25%] items-center justify-center">
          <div className="flex-none h-[6.183px] rotate-[90deg] w-[10px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 7">
                <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #B5BEC6)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
      <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[14px] not-italic relative shrink-0 text-[#4a5660] text-[14px] text-center text-nowrap whitespace-pre">September 2021</p>
      <div className="overflow-clip relative shrink-0 size-[16px]" data-name="Icons">
        <div className="absolute flex inset-[18.75%_30.1%_18.75%_31.25%] items-center justify-center">
          <div className="flex-none h-[6.183px] rotate-[270deg] w-[10px]">
            <div className="relative size-full" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 10 7">
                <path d={svgPaths.p1ee23d00} fill="var(--fill-0, #B5BEC6)" id="Vector" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0 w-full">
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">SAN</p>
      </div>
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">{`MON `}</p>
      </div>
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">TUE</p>
      </div>
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">WED</p>
      </div>
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">THU</p>
      </div>
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">FRI</p>
      </div>
      <div className="content-stretch flex gap-[10px] h-[20px] items-center justify-center relative shrink-0 w-[30px]" data-name="month">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] leading-[12px] not-italic relative shrink-0 text-[#b5bec6] text-[10px] text-center text-nowrap tracking-[1.5px] uppercase whitespace-pre">SAT</p>
      </div>
    </div>
  );
}

function Frame2() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">1</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">2</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">3</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">4</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">5</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">6</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">7</p>
      </div>
    </div>
  );
}

function Frame3() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">8</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">9</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">10</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">11</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">12</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">13</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">14</p>
      </div>
    </div>
  );
}

function Frame4() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">15</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">16</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">17</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">18</p>
      </div>
      <div className="content-stretch flex flex-col items-start relative shrink-0" data-name="Date/active">
        <div className="bg-[#f04d23] content-stretch flex flex-col gap-[10px] items-center justify-center relative rounded-[29px] shrink-0 size-[30px]" data-name="Date/inactive">
          <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[16px] text-center text-white w-[20px]">19</p>
        </div>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">20</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">21</p>
      </div>
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">22</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">23</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">24</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">25</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">26</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">27</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">28</p>
      </div>
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[8px] items-start relative shrink-0">
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">29</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">30</p>
      </div>
      <div className="content-stretch flex flex-col gap-[10px] items-center justify-center relative shrink-0 size-[30px]" data-name="Date/inactive">
        <p className="font-['Avenir_Next_LT_Pro:Demi',_sans-serif] h-[15px] leading-[18px] not-italic relative shrink-0 text-[#4a5660] text-[16px] text-center w-[20px]">31</p>
      </div>
    </div>
  );
}

function Frame7() {
  return (
    <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full">
      <Frame2 />
      <Frame3 />
      <Frame4 />
      <Frame5 />
      <Frame6 />
    </div>
  );
}

export default function Dashboard() {
  return (
    <div className="bg-white relative size-full" data-name="Dashboard">
      <Header />
      <TabBar />
      <StatusBar />
      <div className="absolute bg-[#4285f4] h-[30px] left-[49px] rounded-[15px] top-[253px] w-[126px]" />
      <div className="absolute bg-[#4285f4] h-[30px] left-[202px] rounded-[15px] top-[253px] w-[126px]" />
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[85px] leading-[1.4] left-[190.5px] not-italic text-[#757575] text-[12px] text-center top-[136px] tracking-[-0.24px] translate-x-[-50%] w-[253px]">Join our mentorship platform connecting students with successful alumni. Get personalized guidance, career insights, and build meaningful connections that shape your future.</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[13px] leading-[1.4] left-[279.5px] not-italic text-[#757575] text-[10px] text-center top-[334px] tracking-[-0.2px] translate-x-[-50%] w-[127px]">Add new event/item</p>
      <p className="absolute font-['Inter:Bold',_sans-serif] font-bold leading-[1.5] left-[111px] not-italic text-[13px] text-center text-nowrap text-white top-[257px] translate-x-[-50%] whitespace-pre">Pair mentor</p>
      <p className="absolute font-['Inter:Bold',_sans-serif] font-bold leading-[1.5] left-[264px] not-italic text-[13px] text-center text-nowrap text-white top-[257px] translate-x-[-50%] whitespace-pre">Asses students</p>
      <div className="absolute flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] left-[38px] not-italic text-[16px] text-black text-nowrap top-[323px] tracking-[-0.32px] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Calender</p>
      </div>
      <div className="absolute flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center left-[129px] top-[313px] w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "20", "--transform-inner-height": "20" } as React.CSSProperties}>
        <div className="flex-none rotate-[90deg]">
          <Group />
        </div>
      </div>
      <div className="absolute bg-white box-border content-stretch flex flex-col gap-[22px] items-start left-[37px] overflow-clip p-[24px] rounded-[8px] shadow-[2px_16px_19px_0px_rgba(0,0,0,0.09)] top-[373px] w-[300px]" data-name="Calendar">
        <Frame />
        <Frame1 />
        <Frame7 />
      </div>
    </div>
  );
}