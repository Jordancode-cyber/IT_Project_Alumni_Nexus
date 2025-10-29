import svgPaths from "./svg-zmzgtr8ojv";
import imgUcuResized from "figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png";

function HomeIndicator() {
  return (
    <div className="absolute bottom-0 h-[34px] left-1/2 translate-x-[-50%] w-[375px]" data-name="Home Indicator">
      <div className="absolute bg-black bottom-[8px] h-[5px] left-[calc(50%+0.5px)] rounded-[100px] translate-x-[-50%] w-[134px]" data-name="Home Indicator" />
    </div>
  );
}

function RightSide() {
  return (
    <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]" data-name="Right Side">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 67 12">
        <g id="Right Side">
          <g id="Battery">
            <path d={svgPaths.p284dc240} fill="var(--fill-0, black)" id="Rectangle" opacity="0.35" stroke="var(--stroke-0, black)" />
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

function Copy() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center leading-[1.5] left-[calc(50%-0.5px)] not-italic text-black text-center text-nowrap top-[253px] translate-x-[-50%] whitespace-pre" data-name="Copy">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold relative shrink-0 text-[16px]">Login</p>
      <p className="font-['Inter:Medium',_sans-serif] font-medium relative shrink-0 text-[14px]">{`Enter your Reg/Access number below `}</p>
    </div>
  );
}

function HelpCircle() {
  return (
    <div className="absolute left-[326px] size-[32px] top-[746px]" data-name="Help circle">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Help circle">
          <path d={svgPaths.p2d2b9300} id="Icon" stroke="var(--stroke-0, black)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" />
        </g>
      </svg>
    </div>
  );
}

function Field() {
  return (
    <div className="absolute bg-[#dbe9f4] box-border content-stretch flex gap-[16px] h-[40px] items-center left-[26px] px-[16px] py-[8px] rounded-[8px] top-[375px] w-[323px]" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#dbe9f4] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <p className="[white-space-collapse:collapse] basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic opacity-50 overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap">Enter your registration/access number</p>
    </div>
  );
}

function LogIn() {
  return (
    <div className="relative shrink-0 size-[32px]" data-name="Log in">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Log in">
          <path d={svgPaths.p1c4a1900} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" />
        </g>
      </svg>
    </div>
  );
}

function Button() {
  return (
    <div className="absolute bg-[#386ef8] box-border content-stretch flex gap-[20px] h-[40px] items-center justify-center left-[26px] pl-[30px] pr-0 py-0 rounded-[8px] top-[442px] w-[323px]" data-name="Button">
      <div className="flex flex-col font-['Inter:Black',_sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white">
        <p className="leading-[1.4] whitespace-pre">Log in</p>
      </div>
      <LogIn />
    </div>
  );
}

export default function LoginStudent() {
  return (
    <div className="bg-white relative size-full" data-name="Login-Student">
      <HomeIndicator />
      <StatusBar />
      <Copy />
      <HelpCircle />
      <div className="absolute h-[81px] left-[25px] top-[108px] w-[323px]" data-name="UCU-resized">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgUcuResized} />
      </div>
      <p className="absolute font-['Inter:Bold',_sans-serif] font-bold leading-[1.5] left-[93px] not-italic text-[14px] text-black text-center text-nowrap top-[327px] translate-x-[-50%] whitespace-pre">Registration details</p>
      <Field />
      <Button />
    </div>
  );
}