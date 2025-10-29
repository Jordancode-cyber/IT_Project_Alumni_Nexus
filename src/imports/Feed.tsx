import svgPaths from "./svg-5555oudjwx";
import imgProfileImage from "figma:asset/53061a5ebd6f2d5cd3890e36f5878307a7982428.png";
import imgChapel1 from "figma:asset/5904a605c0e89f3abd2f848db6cb1aaa315d5663.png";
import imgChapel2 from "figma:asset/4493252b81980bab661c28ea3b0694df32acf61a.png";
import imgChapel3 from "figma:asset/b194bdb84726a58d5e7a25910dc12ca6ee2f53b3.png";
import imgChapel4 from "figma:asset/5e57c1ae88bfdc507799ea8383125a2012e8358a.png";
import imgChapel5 from "figma:asset/54afca9960b998f0503c25cef664e0ed211bc8ef.png";
import imgChapel6 from "figma:asset/c2396258fcb846af8baeeb92332fe3d3fe57abfb.png";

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
      <div className="absolute flex flex-col font-['Inter:Bold',_sans-serif] font-bold justify-center leading-[0] left-[164px] not-italic text-[20px] text-black text-nowrap top-[28px] tracking-[-0.4px] translate-y-[-50%]">
        <p className="leading-[1.4] whitespace-pre">Feed</p>
      </div>
    </div>
  );
}

function IconHome() {
  return (
    <div className="absolute left-[26px] size-[24px] top-[12px]" data-name="Icon/Home">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g clipPath="url(#clip0_36_483)" id="Icon/Home">
          <path d={svgPaths.p1bb8da00} fill="var(--fill-0, black)" id="Subtract" />
        </g>
        <defs>
          <clipPath id="clip0_36_483">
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

function Group1() {
  return (
    <div className="absolute contents left-[24px] top-[1261px]">
      <div className="absolute bg-white h-[357px] left-[24px] rounded-[10px] top-[1261px] w-[327px]">
        <div aria-hidden="true" className="absolute border-[#757575] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[10.2px]" />
      </div>
      <div className="absolute h-[160px] left-[40px] rounded-[10px] top-[1279px] w-[295px]" data-name="Chapel 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgChapel1} />
      </div>
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] left-[40px] not-italic text-[#757575] text-[16px] top-[1496px] w-[295px]">This beautiful scenery is what welcomes every individual be it student or individual, its like an invitation to join the best university in the heart of Uganda.</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] left-[40px] not-italic text-[#1e1e1e] text-[24px] top-[1453px] tracking-[-0.48px] w-[279px]">UCU-Chapel</p>
    </div>
  );
}

function Group() {
  return (
    <div className="absolute contents left-[24px] top-[884px]">
      <div className="absolute bg-white h-[357px] left-[24px] rounded-[10px] top-[884px] w-[327px]">
        <div aria-hidden="true" className="absolute border-[#757575] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[10.2px]" />
      </div>
      <div className="absolute h-[160px] left-[40px] rounded-[10px] top-[902px] w-[295px]" data-name="Chapel 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgChapel2} />
      </div>
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] left-[40px] not-italic text-[#757575] text-[16px] top-[1119px] w-[295px]">Here at UCU, performance is everything and that is proof of work right from the ones on top. Samantha is a testament of proof to this formula.</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] left-[40px] not-italic text-[#1e1e1e] text-[24px] top-[1076px] tracking-[-0.48px] w-[279px]">Victory with Samantha</p>
    </div>
  );
}

function Group2() {
  return (
    <div className="absolute contents left-[24px] top-[507px]">
      <div className="absolute bg-white h-[357px] left-[24px] rounded-[10px] top-[507px] w-[327px]">
        <div aria-hidden="true" className="absolute border-[#757575] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[10.2px]" />
      </div>
      <div className="absolute h-[160px] left-[40px] rounded-[10px] top-[525px] w-[295px]" data-name="Chapel 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgChapel3} />
      </div>
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] left-[40px] not-italic text-[#757575] text-[16px] top-[742px] w-[295px]">Uniqueness in every step and every style this is proof as bright colors decorate students as the clinch momenta milestones during graduation.</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] left-[40px] not-italic text-[#1e1e1e] text-[24px] top-[699px] tracking-[-0.48px] w-[279px]">Graduation</p>
    </div>
  );
}

function Group3() {
  return (
    <div className="absolute contents left-[21px] top-[130px]">
      <div className="absolute bg-white h-[357px] left-[21px] rounded-[10px] top-[130px] w-[327px]">
        <div aria-hidden="true" className="absolute border-[#757575] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[10.2px]" />
      </div>
      <div className="absolute h-[160px] left-[37px] rounded-[10px] top-[148px] w-[295px]" data-name="Chapel 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgChapel4} />
      </div>
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] left-[37px] not-italic text-[#757575] text-[16px] top-[365px] w-[295px]">{`UCU Alumni students share their stories on how UCU turned their lives around propelling them not only in their drive for academic excellence but life as a whole. `}</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] left-[37px] not-italic text-[#1e1e1e] text-[24px] top-[322px] tracking-[-0.48px] w-[279px]">Proud Alumni</p>
    </div>
  );
}

function Group4() {
  return (
    <div className="absolute contents left-[24px] top-[1638px]">
      <div className="absolute bg-white h-[357px] left-[24px] rounded-[10px] top-[1638px] w-[327px]">
        <div aria-hidden="true" className="absolute border-[#757575] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[10.2px]" />
      </div>
      <div className="absolute h-[160px] left-[40px] rounded-[10px] top-[1656px] w-[295px]" data-name="Chapel 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgChapel5} />
      </div>
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] left-[40px] not-italic text-[#757575] text-[16px] top-[1873px] w-[295px]">The VC “Canon. Prof. Aaron Mushengyezi” saying that everyone deserves a chance be be rewarded for the work well done at the end.</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] left-[40px] not-italic text-[#1e1e1e] text-[24px] top-[1830px] tracking-[-0.48px] w-[279px]">VC Says it All</p>
    </div>
  );
}

function Group5() {
  return (
    <div className="absolute contents left-[24px] top-[2015px]">
      <div className="absolute bg-white h-[357px] left-[24px] rounded-[10px] top-[2015px] w-[327px]">
        <div aria-hidden="true" className="absolute border-[#757575] border-[0.2px] border-solid inset-[-0.2px] pointer-events-none rounded-[10.2px]" />
      </div>
      <div className="absolute h-[160px] left-[40px] rounded-[10px] top-[2033px] w-[295px]" data-name="Chapel 1">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgChapel6} />
      </div>
      <p className="absolute font-['Inter:Regular',_sans-serif] font-normal leading-[1.4] left-[40px] not-italic text-[#757575] text-[16px] top-[2250px] w-[295px]">Students still look forward and believe that their academic struggles for excellence will forever be fulfilled as long as the keep focused on the goal ahead.</p>
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold leading-[1.2] left-[40px] not-italic text-[#1e1e1e] text-[24px] top-[2207px] tracking-[-0.48px] w-[279px]">Trusting the process</p>
    </div>
  );
}

function Group6() {
  return (
    <div className="absolute contents left-[21px] top-[130px]">
      <p className="absolute font-['Inter:Semi_Bold',_sans-serif] font-semibold h-[13px] leading-[1.4] left-[187.5px] not-italic text-[10px] text-black text-center top-[2392px] tracking-[-0.2px] translate-x-[-50%] w-[127px]">Read more......</p>
      <Group1 />
      <Group />
      <Group2 />
      <Group3 />
      <Group4 />
      <Group5 />
    </div>
  );
}

export default function Feed() {
  return (
    <div className="bg-white relative size-full" data-name="Feed">
      <Header />
      <TabBar />
      <StatusBar />
      <Group6 />
    </div>
  );
}