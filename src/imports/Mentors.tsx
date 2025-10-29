import svgPaths from "./svg-p0xzx8do32";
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
      <div className="absolute flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] left-[148px] not-italic text-[20px] text-black text-nowrap top-[29px] tracking-[-0.4px] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Mentors</p>
      </div>
    </div>
  );
}

function IconHome() {
  return (
    <div className="absolute left-[26px] size-[24px] top-[12px]" data-name="Icon/Home">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_36_942)" id="Icon/Home">
          <path d={svgPaths.p1f74a580} fill="var(--fill-0, black)" id="Subtract" />
        </g>
        <defs>
          <clipPath id="clip0_36_942">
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
    <div className="absolute contents left-[35px] top-[159px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[159px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[159px] w-[149px]" />
    </div>
  );
}

function TextHeading() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[174px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[207px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[201px] top-[207px]">
      <Text />
    </div>
  );
}

function Group7() {
  return (
    <div className="absolute contents left-[201px] top-[174px]">
      <TextHeading />
      <Group5 />
    </div>
  );
}

function TextHeading1() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[174px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text1() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[207px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[45px] top-[207px]">
      <Text1 />
    </div>
  );
}

function Group8() {
  return (
    <div className="absolute contents left-[45px] top-[174px]">
      <TextHeading1 />
      <Group6 />
    </div>
  );
}

function Group9() {
  return (
    <div className="absolute contents left-[24px] top-[138px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[138px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group />
      <Group7 />
      <Group8 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[240px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[240px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute contents left-[35px] top-[401px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[401px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[401px] w-[149px]" />
    </div>
  );
}

function TextHeading2() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[416px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text2() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[449px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group24() {
  return (
    <div className="absolute contents left-[201px] top-[449px]">
      <Text2 />
    </div>
  );
}

function Group25() {
  return (
    <div className="absolute contents left-[201px] top-[416px]">
      <TextHeading2 />
      <Group24 />
    </div>
  );
}

function TextHeading3() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[416px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text3() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[449px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group26() {
  return (
    <div className="absolute contents left-[45px] top-[449px]">
      <Text3 />
    </div>
  );
}

function Group27() {
  return (
    <div className="absolute contents left-[45px] top-[416px]">
      <TextHeading3 />
      <Group26 />
    </div>
  );
}

function Group10() {
  return (
    <div className="absolute contents left-[24px] top-[380px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[380px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group1 />
      <Group25 />
      <Group27 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[482px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[482px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[35px] top-[623px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[623px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[623px] w-[149px]" />
    </div>
  );
}

function TextHeading4() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[638px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text4() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[671px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group28() {
  return (
    <div className="absolute contents left-[201px] top-[671px]">
      <Text4 />
    </div>
  );
}

function Group29() {
  return (
    <div className="absolute contents left-[201px] top-[638px]">
      <TextHeading4 />
      <Group28 />
    </div>
  );
}

function TextHeading5() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[638px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text5() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[671px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group30() {
  return (
    <div className="absolute contents left-[45px] top-[671px]">
      <Text5 />
    </div>
  );
}

function Group31() {
  return (
    <div className="absolute contents left-[45px] top-[638px]">
      <TextHeading5 />
      <Group30 />
    </div>
  );
}

function Group11() {
  return (
    <div className="absolute contents left-[24px] top-[622px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[622px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group2 />
      <Group29 />
      <Group31 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[704px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[704px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[35px] top-[871px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[871px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[871px] w-[149px]" />
    </div>
  );
}

function TextHeading6() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[886px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text6() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[919px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group32() {
  return (
    <div className="absolute contents left-[201px] top-[919px]">
      <Text6 />
    </div>
  );
}

function Group33() {
  return (
    <div className="absolute contents left-[201px] top-[886px]">
      <TextHeading6 />
      <Group32 />
    </div>
  );
}

function TextHeading7() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[886px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text7() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[919px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group34() {
  return (
    <div className="absolute contents left-[45px] top-[919px]">
      <Text7 />
    </div>
  );
}

function Group35() {
  return (
    <div className="absolute contents left-[45px] top-[886px]">
      <TextHeading7 />
      <Group34 />
    </div>
  );
}

function Group12() {
  return (
    <div className="absolute contents left-[24px] top-[864px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[864px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group3 />
      <Group33 />
      <Group35 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[952px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[952px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[35px] top-[1113px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1113px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1113px] w-[149px]" />
    </div>
  );
}

function TextHeading8() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1128px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text8() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1161px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group36() {
  return (
    <div className="absolute contents left-[201px] top-[1161px]">
      <Text8 />
    </div>
  );
}

function Group37() {
  return (
    <div className="absolute contents left-[201px] top-[1128px]">
      <TextHeading8 />
      <Group36 />
    </div>
  );
}

function TextHeading9() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1128px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text9() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1161px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group38() {
  return (
    <div className="absolute contents left-[45px] top-[1161px]">
      <Text9 />
    </div>
  );
}

function Group39() {
  return (
    <div className="absolute contents left-[45px] top-[1128px]">
      <TextHeading9 />
      <Group38 />
    </div>
  );
}

function Group13() {
  return (
    <div className="absolute contents left-[24px] top-[1106px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[1106px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group4 />
      <Group37 />
      <Group39 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[1194px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[1194px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group40() {
  return (
    <div className="absolute contents left-[35px] top-[1359px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1359px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1359px] w-[149px]" />
    </div>
  );
}

function TextHeading10() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1374px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text10() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1407px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group41() {
  return (
    <div className="absolute contents left-[201px] top-[1407px]">
      <Text10 />
    </div>
  );
}

function Group42() {
  return (
    <div className="absolute contents left-[201px] top-[1374px]">
      <TextHeading10 />
      <Group41 />
    </div>
  );
}

function TextHeading11() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1374px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text11() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1407px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group43() {
  return (
    <div className="absolute contents left-[45px] top-[1407px]">
      <Text11 />
    </div>
  );
}

function Group44() {
  return (
    <div className="absolute contents left-[45px] top-[1374px]">
      <TextHeading11 />
      <Group43 />
    </div>
  );
}

function Group14() {
  return (
    <div className="absolute contents left-[24px] top-[1348px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[1348px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group40 />
      <Group42 />
      <Group44 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[1440px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[1440px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group45() {
  return (
    <div className="absolute contents left-[35px] top-[1605px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1605px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1605px] w-[149px]" />
    </div>
  );
}

function TextHeading12() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1620px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text12() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1653px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group46() {
  return (
    <div className="absolute contents left-[201px] top-[1653px]">
      <Text12 />
    </div>
  );
}

function Group47() {
  return (
    <div className="absolute contents left-[201px] top-[1620px]">
      <TextHeading12 />
      <Group46 />
    </div>
  );
}

function TextHeading13() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1620px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text13() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1653px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group48() {
  return (
    <div className="absolute contents left-[45px] top-[1653px]">
      <Text13 />
    </div>
  );
}

function Group49() {
  return (
    <div className="absolute contents left-[45px] top-[1620px]">
      <TextHeading13 />
      <Group48 />
    </div>
  );
}

function Group15() {
  return (
    <div className="absolute contents left-[24px] top-[1590px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[1590px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group45 />
      <Group47 />
      <Group49 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[1686px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[1686px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group50() {
  return (
    <div className="absolute contents left-[35px] top-[1847px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1847px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[1847px] w-[149px]" />
    </div>
  );
}

function TextHeading14() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1862px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text14() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[1895px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group51() {
  return (
    <div className="absolute contents left-[201px] top-[1895px]">
      <Text14 />
    </div>
  );
}

function Group52() {
  return (
    <div className="absolute contents left-[201px] top-[1862px]">
      <TextHeading14 />
      <Group51 />
    </div>
  );
}

function TextHeading15() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1862px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text15() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[1895px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group53() {
  return (
    <div className="absolute contents left-[45px] top-[1895px]">
      <Text15 />
    </div>
  );
}

function Group54() {
  return (
    <div className="absolute contents left-[45px] top-[1862px]">
      <TextHeading15 />
      <Group53 />
    </div>
  );
}

function Group16() {
  return (
    <div className="absolute contents left-[24px] top-[1832px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[1832px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group50 />
      <Group52 />
      <Group54 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[1928px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[1928px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group55() {
  return (
    <div className="absolute contents left-[35px] top-[2095px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2095px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2095px] w-[149px]" />
    </div>
  );
}

function TextHeading16() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[2110px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text16() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[2143px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group56() {
  return (
    <div className="absolute contents left-[201px] top-[2143px]">
      <Text16 />
    </div>
  );
}

function Group57() {
  return (
    <div className="absolute contents left-[201px] top-[2110px]">
      <TextHeading16 />
      <Group56 />
    </div>
  );
}

function TextHeading17() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[2110px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text17() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[2143px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group58() {
  return (
    <div className="absolute contents left-[45px] top-[2143px]">
      <Text17 />
    </div>
  );
}

function Group59() {
  return (
    <div className="absolute contents left-[45px] top-[2110px]">
      <TextHeading17 />
      <Group58 />
    </div>
  );
}

function Group17() {
  return (
    <div className="absolute contents left-[24px] top-[2074px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[2074px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group55 />
      <Group57 />
      <Group59 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[2176px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[2176px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group60() {
  return (
    <div className="absolute contents left-[35px] top-[2337px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2337px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2337px] w-[149px]" />
    </div>
  );
}

function TextHeading18() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[2352px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text18() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[2385px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group61() {
  return (
    <div className="absolute contents left-[201px] top-[2385px]">
      <Text18 />
    </div>
  );
}

function Group62() {
  return (
    <div className="absolute contents left-[201px] top-[2352px]">
      <TextHeading18 />
      <Group61 />
    </div>
  );
}

function TextHeading19() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[2352px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text19() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[2385px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group63() {
  return (
    <div className="absolute contents left-[45px] top-[2385px]">
      <Text19 />
    </div>
  );
}

function Group64() {
  return (
    <div className="absolute contents left-[45px] top-[2352px]">
      <TextHeading19 />
      <Group63 />
    </div>
  );
}

function Group18() {
  return (
    <div className="absolute contents left-[24px] top-[2316px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[2316px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group60 />
      <Group62 />
      <Group64 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[2418px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[2418px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group65() {
  return (
    <div className="absolute contents left-[35px] top-[2583px]">
      <div className="absolute bg-white h-[180px] left-[35px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2583px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[190px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2583px] w-[149px]" />
    </div>
  );
}

function TextHeading20() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[2598px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text20() {
  return (
    <div className="absolute content-stretch flex items-start left-[201px] top-[2631px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group66() {
  return (
    <div className="absolute contents left-[201px] top-[2631px]">
      <Text20 />
    </div>
  );
}

function Group67() {
  return (
    <div className="absolute contents left-[201px] top-[2598px]">
      <TextHeading20 />
      <Group66 />
    </div>
  );
}

function TextHeading21() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[2598px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text21() {
  return (
    <div className="absolute content-stretch flex items-start left-[45px] top-[2631px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group68() {
  return (
    <div className="absolute contents left-[45px] top-[2631px]">
      <Text21 />
    </div>
  );
}

function Group69() {
  return (
    <div className="absolute contents left-[45px] top-[2598px]">
      <TextHeading21 />
      <Group68 />
    </div>
  );
}

function Group19() {
  return (
    <div className="absolute contents left-[24px] top-[2558px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[24px] rounded-[10px] top-[2558px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group65 />
      <Group67 />
      <Group69 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[45px] text-[13px] text-black top-[2664px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[201px] text-[13px] text-black top-[2664px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group70() {
  return (
    <div className="absolute contents left-[38px] top-[2831px]">
      <div className="absolute bg-white h-[180px] left-[38px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2831px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[193px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[2831px] w-[149px]" />
    </div>
  );
}

function TextHeading22() {
  return (
    <div className="absolute content-stretch flex items-start left-[204px] top-[2846px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text22() {
  return (
    <div className="absolute content-stretch flex items-start left-[204px] top-[2879px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group71() {
  return (
    <div className="absolute contents left-[204px] top-[2879px]">
      <Text22 />
    </div>
  );
}

function Group72() {
  return (
    <div className="absolute contents left-[204px] top-[2846px]">
      <TextHeading22 />
      <Group71 />
    </div>
  );
}

function TextHeading23() {
  return (
    <div className="absolute content-stretch flex items-start left-[48px] top-[2846px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text23() {
  return (
    <div className="absolute content-stretch flex items-start left-[48px] top-[2879px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group73() {
  return (
    <div className="absolute contents left-[48px] top-[2879px]">
      <Text23 />
    </div>
  );
}

function Group74() {
  return (
    <div className="absolute contents left-[48px] top-[2846px]">
      <TextHeading23 />
      <Group73 />
    </div>
  );
}

function Group20() {
  return (
    <div className="absolute contents left-[27px] top-[2800px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[27px] rounded-[10px] top-[2800px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group70 />
      <Group72 />
      <Group74 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[48px] text-[13px] text-black top-[2912px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[204px] text-[13px] text-black top-[2912px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group75() {
  return (
    <div className="absolute contents left-[38px] top-[3084px]">
      <div className="absolute bg-white h-[180px] left-[38px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[3084px] w-[149px]" />
      <div className="absolute bg-white h-[180px] left-[193px] rounded-[5px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] top-[3084px] w-[149px]" />
    </div>
  );
}

function TextHeading24() {
  return (
    <div className="absolute content-stretch flex items-start left-[204px] top-[3099px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text24() {
  return (
    <div className="absolute content-stretch flex items-start left-[204px] top-[3132px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group76() {
  return (
    <div className="absolute contents left-[204px] top-[3132px]">
      <Text24 />
    </div>
  );
}

function Group77() {
  return (
    <div className="absolute contents left-[204px] top-[3099px]">
      <TextHeading24 />
      <Group76 />
    </div>
  );
}

function TextHeading25() {
  return (
    <div className="absolute content-stretch flex items-start left-[48px] top-[3099px]" data-name="Text Heading">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] not-italic relative shrink-0 text-[#1e1e1e] text-[24px] text-nowrap tracking-[-0.48px] whitespace-pre">Mentor</p>
    </div>
  );
}

function Text25() {
  return (
    <div className="absolute content-stretch flex items-start left-[48px] top-[3132px] w-[36px]" data-name="Text">
      <p className="basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic relative shrink-0 text-[#1e1e1e] text-[16px]">Bio:</p>
    </div>
  );
}

function Group78() {
  return (
    <div className="absolute contents left-[48px] top-[3132px]">
      <Text25 />
    </div>
  );
}

function Group79() {
  return (
    <div className="absolute contents left-[48px] top-[3099px]">
      <TextHeading25 />
      <Group78 />
    </div>
  );
}

function Group21() {
  return (
    <div className="absolute contents left-[27px] top-[3042px]">
      <div className="absolute bg-[rgba(255,255,255,0.95)] h-[217px] left-[27px] rounded-[10px] top-[3042px] w-[327px]">
        <div className="absolute inset-0 pointer-events-none shadow-[0px_4px_4px_0px_inset_rgba(0,0,0,0.25)]" />
      </div>
      <Group75 />
      <Group77 />
      <Group79 />
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[48px] text-[13px] text-black top-[3165px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
      <p className="absolute font-['SF_Pro:Regular',_sans-serif] font-normal h-[84px] leading-[16px] left-[204px] text-[13px] text-black top-[3165px] w-[127px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Hello, my name is Feta Jordan. I am currently doing a Diploma in Information Tech.
      </p>
    </div>
  );
}

function Group22() {
  return (
    <div className="absolute contents left-[24px] top-[138px]">
      <Group9 />
      <Group10 />
      <Group11 />
      <Group12 />
      <Group13 />
      <Group14 />
      <Group15 />
      <Group16 />
      <Group17 />
      <Group18 />
      <Group19 />
      <Group20 />
      <Group21 />
    </div>
  );
}

function Group23() {
  return (
    <div className="absolute contents left-[24px] top-[138px]">
      <Group22 />
    </div>
  );
}

export default function Mentors() {
  return (
    <div className="bg-white relative size-full" data-name="Mentors">
      <Header />
      <TabBar />
      <StatusBar />
      <Group23 />
    </div>
  );
}