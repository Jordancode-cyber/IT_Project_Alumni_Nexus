# 🎨 Design Customization Examples

Real-world examples of how to customize and use the exported designs.

---

## Example 1: Rebranding for Different University

```tsx
// CustomUniversityBranding.tsx
import { SplashScreenDesign } from './designs/SplashScreenDesign';
import { RegistrationDesign } from './designs/RegistrationDesign';
import { StudentLoginDesign } from './designs/StudentLoginDesign';
import customLogo from './assets/my-university-logo.png';

// Update globals.css first:
// :root {
//   --primary: #your-university-blue;
//   --ucu-blue: #your-university-blue;
// }

export function BrandedSplashScreen() {
  return (
    <SplashScreenDesign
      logoSrc={customLogo}
      logoAlt="Your University Name"
      bgColor="bg-gradient-to-br from-[#your-color] to-[#your-accent]"
    />
  );
}

export function BrandedRegistration() {
  return (
    <RegistrationDesign
      logoSrc={customLogo}
      title="Join Your University Connect"
      subtitle="Register for alumni mentorship"
      primaryColor="bg-[#your-color]"
      buttonText="Register Now"
    />
  );
}

export function BrandedLogin() {
  return (
    <StudentLoginDesign
      logoSrc={customLogo}
      title="Welcome Back"
      subtitle="Login to continue your journey"
      primaryColor="bg-[#your-color]"
    />
  );
}
```

---

## Example 2: Multi-Language Support

```tsx
// TranslatedDesigns.tsx
import { RegistrationDesign } from './designs/RegistrationDesign';

const translations = {
  en: {
    title: "Registration",
    subtitle: "Fill in your details to register",
    button: "Submit"
  },
  fr: {
    title: "Inscription",
    subtitle: "Remplissez vos informations pour vous inscrire",
    button: "Soumettre"
  },
  sw: {
    title: "Usajili",
    subtitle: "Jaza maelezo yako kusajili",
    button: "Wasilisha"
  }
};

export function LocalizedRegistration({ language = 'en' }) {
  const t = translations[language];
  
  return (
    <RegistrationDesign
      title={t.title}
      subtitle={t.subtitle}
      buttonText={t.button}
    />
  );
}
```

---

## Example 3: Corporate/Professional Theme

```tsx
// CorporateTheme.tsx
import { DashboardDesign } from './designs/DashboardDesign';
import { AdminLoginDesign } from './designs/AdminLoginDesign';

// Corporate color scheme
const corporateColors = {
  primary: 'bg-slate-700',
  accent: 'bg-amber-500',
  success: 'bg-emerald-600',
  warning: 'bg-orange-500'
};

export function CorporateDashboard() {
  return (
    <DashboardDesign
      userName="John Corporate"
      userEmail="john@enterprise.com"
      primaryColor={corporateColors.primary}
      accentColor={corporateColors.accent}
      activeMentorships={10}
      upcomingSessions={25}
      totalMentors={50}
    />
  );
}

export function CorporateAdminLogin() {
  return (
    <AdminLoginDesign
      title="Enterprise Admin Portal"
      subtitle="Secure access for administrators"
      primaryColor={corporateColors.primary}
      usernameLabel="Corporate ID"
      passwordLabel="Security Code"
    />
  );
}
```

---

## Example 4: High School/Young Audience Theme

```tsx
// YouthTheme.tsx
import { SplashScreenDesign } from './designs/SplashScreenDesign';
import { RegistrationDesign } from './designs/RegistrationDesign';

// Bright, energetic colors
const youthColors = {
  primary: 'bg-gradient-to-r from-pink-500 to-purple-500',
  accent: 'bg-gradient-to-r from-cyan-500 to-blue-500',
  success: 'bg-gradient-to-r from-green-400 to-emerald-500'
};

export function YouthSplashScreen() {
  return (
    <SplashScreenDesign
      bgColor="bg-gradient-to-br from-purple-400 via-pink-400 to-blue-400"
      showStatusBar={true}
    />
  );
}

export function YouthRegistration() {
  return (
    <RegistrationDesign
      title="Let's Get Started! 🚀"
      subtitle="Join the coolest mentorship platform"
      primaryColor="bg-gradient-to-r from-pink-500 to-purple-600"
      buttonText="Sign Me Up!"
    />
  );
}
```

---

## Example 5: Accessibility-Enhanced Version

```tsx
// AccessibleDesigns.tsx
import { StudentLoginDesign } from './designs/StudentLoginDesign';
import { RegistrationDesign } from './designs/RegistrationDesign';

// High contrast colors for better visibility
export function AccessibleLogin() {
  return (
    <StudentLoginDesign
      title="Login - Student Portal"
      subtitle="Enter your credentials to access your account"
      inputLabel="Registration Number (Required)"
      inputPlaceholder="Enter your 10-digit registration number"
      buttonText="Login to Dashboard"
      primaryColor="bg-blue-700" // Higher contrast
      // Add ARIA labels and enhanced focus states in actual implementation
    />
  );
}

export function AccessibleRegistration() {
  return (
    <RegistrationDesign
      title="Account Registration"
      subtitle="All fields are required unless marked optional"
      buttonText="Submit Registration Form"
      primaryColor="bg-blue-700"
      // Implement:
      // - Larger touch targets
      // - Enhanced focus indicators
      // - Screen reader support
      // - Keyboard navigation
    />
  );
}
```

---

## Example 6: Gamified Design

```tsx
// GamifiedDesigns.tsx
import { DashboardDesign } from './designs/DashboardDesign';

export function GamifiedDashboard({ userLevel = 5, experience = 750, achievements = 12 }) {
  return (
    <div>
      {/* Level Progress Bar */}
      <div className="px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600">
        <div className="flex items-center justify-between text-white mb-2">
          <span className="font-semibold">Level {userLevel} Mentee</span>
          <span className="text-sm">{experience}/1000 XP</span>
        </div>
        <div className="w-full h-3 bg-white/30 rounded-full overflow-hidden">
          <div 
            className="h-full bg-white rounded-full transition-all duration-300"
            style={{ width: `${(experience / 1000) * 100}%` }}
          />
        </div>
      </div>

      {/* Regular Dashboard with custom stats */}
      <DashboardDesign
        activeMentorships={5}
        upcomingSessions={8}
        totalMentors={15}
      />

      {/* Achievement Badges */}
      <div className="px-6 py-4">
        <h3 className="font-semibold text-lg mb-3">🏆 Achievements ({achievements})</h3>
        <div className="grid grid-cols-4 gap-3">
          {['🎯', '⭐', '🔥', '💯', '👑', '🚀', '💪', '🎓'].map((emoji, i) => (
            <div key={i} className="aspect-square rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-2xl">
              {emoji}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
```

---

## Example 7: Dark Mode Implementation

```tsx
// DarkModeDesigns.tsx
import { useState } from 'react';
import { StudentLoginDesign } from './designs/StudentLoginDesign';

// First, update the design files to support dark mode
// Add dark: variants to all color classes

export function DarkModeLogin() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? 'dark' : ''}>
      {/* Toggle Button */}
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="absolute top-4 right-4 z-50 p-2 rounded-full bg-gray-200 dark:bg-gray-700"
      >
        {darkMode ? '☀️' : '🌙'}
      </button>

      {/* Login with dark mode support */}
      <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
        <StudentLoginDesign
          primaryColor={darkMode ? 'bg-blue-600' : 'bg-primary'}
        />
      </div>
    </div>
  );
}
```

---

## Example 8: Animated Transitions

```tsx
// AnimatedDesigns.tsx
import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { SplashScreenDesign } from './designs/SplashScreenDesign';
import { RegistrationDesign } from './designs/RegistrationDesign';

export function AnimatedOnboarding() {
  const [currentScreen, setCurrentScreen] = useState('splash');

  useEffect(() => {
    if (currentScreen === 'splash') {
      setTimeout(() => setCurrentScreen('registration'), 2500);
    }
  }, [currentScreen]);

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Splash Screen with fade out */}
      {currentScreen === 'splash' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <SplashScreenDesign />
        </motion.div>
      )}

      {/* Registration with slide in */}
      {currentScreen === 'registration' && (
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          transition={{ type: 'spring', damping: 20 }}
        >
          <RegistrationDesign />
        </motion.div>
      )}
    </div>
  );
}
```

---

## Example 9: Multi-Step Form with Progress

```tsx
// MultiStepRegistration.tsx
import { useState } from 'react';
import { RegistrationDesign } from './designs/RegistrationDesign';

export function MultiStepRegistration() {
  const [step, setStep] = useState(1);
  const totalSteps = 3;

  return (
    <div>
      {/* Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-gray-200 z-50">
        <div 
          className="h-full bg-primary transition-all duration-300"
          style={{ width: `${(step / totalSteps) * 100}%` }}
        />
      </div>

      {/* Step Counter */}
      <div className="fixed top-4 right-4 z-40 bg-white rounded-full px-4 py-2 shadow-lg">
        <span className="text-sm font-semibold">
          Step {step} of {totalSteps}
        </span>
      </div>

      {/* Dynamic Content Based on Step */}
      <RegistrationDesign
        title={`Step ${step}: ${getTitleForStep(step)}`}
        subtitle={getSubtitleForStep(step)}
        buttonText={step === totalSteps ? 'Complete Registration' : 'Continue'}
        onSubmit={() => {
          if (step < totalSteps) {
            setStep(step + 1);
          } else {
            // Submit final form
            console.log('Registration complete!');
          }
        }}
        onBack={() => step > 1 && setStep(step - 1)}
      />
    </div>
  );
}

function getTitleForStep(step: number) {
  const titles = {
    1: 'Personal Information',
    2: 'Academic Details',
    3: 'Account Setup'
  };
  return titles[step] || '';
}

function getSubtitleForStep(step: number) {
  const subtitles = {
    1: 'Tell us about yourself',
    2: 'Your educational background',
    3: 'Create your login credentials'
  };
  return subtitles[step] || '';
}
```

---

## Example 10: Custom Dashboard with Real-Time Data

```tsx
// RealTimeDashboard.tsx
import { useState, useEffect } from 'react';
import { DashboardDesign } from './designs/DashboardDesign';

export function RealTimeDashboard() {
  const [stats, setStats] = useState({
    activeMentorships: 0,
    upcomingSessions: 0,
    totalMentors: 0
  });

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Fetch from API in real implementation
      setStats({
        activeMentorships: Math.floor(Math.random() * 10) + 1,
        upcomingSessions: Math.floor(Math.random() * 15) + 1,
        totalMentors: Math.floor(Math.random() * 20) + 10
      });
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <DashboardDesign
      userName="Real-Time User"
      userEmail="user@example.com"
      activeMentorships={stats.activeMentorships}
      upcomingSessions={stats.upcomingSessions}
      totalMentors={stats.totalMentors}
    />
  );
}
```

---

## 🎯 Key Takeaways

1. **Props are Powerful**: Use props to make designs flexible
2. **Color Consistency**: Maintain a consistent color scheme
3. **Animation Enhances**: Add subtle animations for better UX
4. **Accessibility Matters**: Always consider accessibility
5. **Test Everything**: Test on real devices and different screen sizes

---

## 📚 Additional Resources

- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Motion Documentation](https://motion.dev)
- [React Documentation](https://react.dev)
- [Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)

---

**Have a unique customization idea? Share it with the community! 🚀**
