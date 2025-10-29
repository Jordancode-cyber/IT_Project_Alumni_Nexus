/**
 * DASHBOARD DESIGN
 * 
 * Mobile-first dashboard layout design from Figma
 * 
 * CUSTOMIZATION GUIDE:
 * - Stats Cards: Modify card colors, icons, values
 * - Action Buttons: Change button colors, text, icons
 * - Profile Section: Customize user info display
 * - Navigation: Modify bottom nav icons and labels
 * - Colors: Update primary/secondary colors throughout
 */

import svgPaths from '../imports/svg-ggaewwuc4j';
import imgUcuResized from '../imports/figma:asset/9cf6d6c94775bae75d60f48aaf967ce996db0724.png';

interface DashboardDesignProps {
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
  activeMentorships?: number;
  upcomingSessions?: number;
  totalMentors?: number;
  primaryColor?: string;
  accentColor?: string;
}

function StatusBar() {
  return (
    <div className="h-[44px] relative w-full">
      <div className="absolute h-[11.336px] right-[14.67px] top-[17.33px] w-[66.661px]">
        <svg className="block size-full" fill="none" viewBox="0 0 67 12">
          <g>
            <path d={svgPaths.p284dc240} fill="black" opacity="0.35" />
            <path d={svgPaths.p3b01f0e0} fill="black" opacity="0.4" />
            <path d={svgPaths.p11b4bf10} fill="black" />
            <path d={svgPaths.pc434800} fill="black" />
            <path d={svgPaths.p28a9ed00} fill="black" />
          </g>
        </svg>
      </div>
      <div className="absolute h-[21px] left-[21px] top-[12px] w-[54px]">
        <svg className="block size-full" fill="none" viewBox="0 0 54 21">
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

function ProfileHeader({ name, email, avatar }: { name?: string; email?: string; avatar?: string }) {
  return (
    <div className="px-6 pt-6 pb-4">
      <div className="flex items-center gap-4">
        {/* EDIT: Customize avatar size and styling */}
        <div className="w-[60px] h-[60px] rounded-full bg-primary/10 flex items-center justify-center overflow-hidden">
          {avatar ? (
            <img src={avatar} alt={name} className="w-full h-full object-cover" />
          ) : (
            <span className="text-[24px] font-semibold text-primary">
              {name?.charAt(0) || 'U'}
            </span>
          )}
        </div>
        
        {/* EDIT: Customize user info display */}
        <div className="flex-1">
          <h2 className="font-semibold text-[18px] text-black">
            {name || 'User Name'}
          </h2>
          <p className="text-[14px] text-gray-600">
            {email || 'user@example.com'}
          </p>
        </div>

        {/* EDIT: Add settings or notification icons */}
        <button className="w-[40px] h-[40px] rounded-full hover:bg-gray-100 flex items-center justify-center">
          <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: { title: string; value: number; icon: string; color: string }) {
  return (
    <div className={`rounded-[12px] p-4 ${color}`}>
      {/* EDIT: Customize card layout and styling */}
      <div className="flex items-start justify-between mb-3">
        <div className="text-[32px]">{icon}</div>
        <div className="w-[40px] h-[40px] rounded-full bg-white/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </div>
      </div>
      <div className="text-white">
        <div className="text-[28px] font-bold">{value}</div>
        <div className="text-[14px] opacity-90">{title}</div>
      </div>
    </div>
  );
}

function StatsGrid({ activeMentorships = 3, upcomingSessions = 5, totalMentors = 12 }: { activeMentorships?: number; upcomingSessions?: number; totalMentors?: number }) {
  return (
    <div className="px-6 pb-6 space-y-4">
      {/* EDIT: Change stat card colors and values */}
      <StatCard 
        title="Active Mentorships" 
        value={activeMentorships} 
        icon="🎯"
        color="bg-gradient-to-br from-primary to-primary/80"
      />
      <div className="grid grid-cols-2 gap-4">
        <StatCard 
          title="Upcoming Sessions" 
          value={upcomingSessions} 
          icon="📅"
          color="bg-gradient-to-br from-green-500 to-green-600"
        />
        <StatCard 
          title="Total Mentors" 
          value={totalMentors} 
          icon="👥"
          color="bg-gradient-to-br from-purple-500 to-purple-600"
        />
      </div>
    </div>
  );
}

function ActionButton({ label, icon, color }: { label: string; icon: React.ReactNode; color: string }) {
  return (
    <button className={`flex items-center gap-3 p-4 rounded-[12px] ${color} hover:opacity-90 transition-opacity w-full`}>
      <div className="w-[48px] h-[48px] rounded-full bg-white/20 flex items-center justify-center">
        {icon}
      </div>
      <span className="text-white font-semibold text-[16px]">{label}</span>
    </button>
  );
}

function QuickActions() {
  return (
    <div className="px-6 pb-6 space-y-3">
      {/* EDIT: Customize section header */}
      <h3 className="font-semibold text-[18px] text-black mb-4">Quick Actions</h3>
      
      {/* EDIT: Add, remove, or customize action buttons */}
      <ActionButton 
        label="Find a Mentor"
        icon={<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>}
        color="bg-blue-600"
      />
      <ActionButton 
        label="Schedule Session"
        icon={<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>}
        color="bg-green-600"
      />
      <ActionButton 
        label="View Messages"
        icon={<svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" /></svg>}
        color="bg-purple-600"
      />
    </div>
  );
}

function BottomNavigation() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 max-w-[375px] mx-auto">
      <div className="flex items-center justify-around h-[70px] px-4">
        {/* EDIT: Customize navigation items */}
        {['Home', 'Search', 'Calendar', 'Profile'].map((item, index) => (
          <button key={item} className={`flex flex-col items-center gap-1 ${index === 0 ? 'text-primary' : 'text-gray-400'}`}>
            <div className="w-6 h-6" />
            <span className="text-[12px]">{item}</span>
          </button>
        ))}
      </div>
      {/* Home Indicator */}
      <div className="h-[34px] flex items-end justify-center pb-[8px]">
        <div className="w-[134px] h-[5px] bg-black rounded-[100px]" />
      </div>
    </div>
  );
}

export function DashboardDesign({
  userName = "John Doe",
  userEmail = "john@example.com",
  userAvatar,
  activeMentorships = 3,
  upcomingSessions = 5,
  totalMentors = 12,
  primaryColor = "bg-primary",
  accentColor = "bg-accent"
}: DashboardDesignProps) {
  return (
    <div className="relative min-h-screen bg-gray-50 max-w-[375px] mx-auto pb-[104px]">
      {/* Status Bar */}
      <StatusBar />

      {/* Profile Header */}
      <ProfileHeader name={userName} email={userEmail} avatar={userAvatar} />

      {/* Stats Grid */}
      <StatsGrid 
        activeMentorships={activeMentorships}
        upcomingSessions={upcomingSessions}
        totalMentors={totalMentors}
      />

      {/* Quick Actions */}
      <QuickActions />

      {/* Bottom Navigation */}
      <BottomNavigation />
    </div>
  );
}

/**
 * USAGE EXAMPLES:
 * 
 * // Default design
 * <DashboardDesign />
 * 
 * // Custom user data
 * <DashboardDesign
 *   userName="Jane Smith"
 *   userEmail="jane@university.edu"
 *   activeMentorships={5}
 *   upcomingSessions={8}
 * />
 * 
 * // Custom colors
 * <DashboardDesign
 *   primaryColor="bg-blue-600"
 *   accentColor="bg-green-500"
 * />
 */
