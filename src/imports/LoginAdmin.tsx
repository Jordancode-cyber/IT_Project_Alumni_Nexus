import svgPaths from "./svg-veefmi41y";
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
    <div className="absolute content-stretch flex flex-col gap-[2px] items-center leading-[1.5] left-[calc(50%-12.5px)] not-italic text-black text-center text-nowrap top-[246px] translate-x-[-50%] whitespace-pre" data-name="Copy">
      <p className="font-['Inter:Semi_Bold',_sans-serif] font-semibold relative shrink-0 text-[16px]">Login</p>
      <p className="font-['Inter:Medium',_sans-serif] font-medium relative shrink-0 text-[14px]">{`Enter your Admin credentials below `}</p>
    </div>
  );
}

function Field() {
  return (
    <div className="bg-[#dbe9f4] h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#dbe9f4] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[40px] items-center px-[16px] py-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic opacity-50 overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap">{`Admin login `}</p>
        </div>
      </div>
    </div>
  );
}

function InputButton() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[25px] top-[324px] w-[311px]" data-name="Input + Button">
      <Field />
    </div>
  );
}

function Field1() {
  return (
    <div className="bg-[#dbe9f4] h-[40px] relative rounded-[8px] shrink-0 w-full" data-name="Field">
      <div aria-hidden="true" className="absolute border border-[#e0e0e0] border-solid inset-0 pointer-events-none rounded-[8px]" />
      <div className="flex flex-row items-center size-full">
        <div className="box-border content-stretch flex gap-[16px] h-[40px] items-center px-[16px] py-[8px] relative w-full">
          <p className="[white-space-collapse:collapse] basis-0 font-['Inter:Regular',_sans-serif] font-normal grow leading-[1.4] min-h-px min-w-px not-italic opacity-50 overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-black text-nowrap">Admin password</p>
        </div>
      </div>
    </div>
  );
}

function InputButton1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[16px] items-start left-[25px] top-[395px] w-[311px]" data-name="Input + Button">
      <Field1 />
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
    <div className="absolute bg-[#386ef8] box-border content-stretch flex gap-[8px] h-[40px] items-center justify-center left-[25px] px-[16px] py-0 rounded-[8px] top-[440px] w-[311px]" data-name="Button">
      <div className="flex flex-col font-['Inter:Black',_sans-serif] font-black justify-center leading-[0] not-italic relative shrink-0 text-[14px] text-nowrap text-white">
        <p className="leading-[1.4] whitespace-pre">Log in</p>
      </div>
      <LogIn />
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

export default function LoginAdmin() {
  return (
    <div className="bg-white relative size-full" data-name="Login-Admin">
      <HomeIndicator />
      <StatusBar />
      <Copy />
      <p className="absolute font-['Inter:Bold',_sans-serif] font-bold leading-[1.5] left-[53.5px] not-italic text-[14px] text-black text-center text-nowrap top-[298px] translate-x-[-50%] whitespace-pre">Admin</p>
      <InputButton />
      <p className="absolute font-['Inter:Bold',_sans-serif] font-bold leading-[1.5] left-[65px] not-italic text-[14px] text-black text-center text-nowrap top-[369px] translate-x-[-50%] whitespace-pre">Password</p>
      <InputButton1 />
      <Button />
      <HelpCircle />
      <div className="absolute h-[81px] left-[25px] top-[108px] w-[323px]" data-name="UCU-resized">
        <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgUcuResized} />
      </div>
    </div>
  );
}