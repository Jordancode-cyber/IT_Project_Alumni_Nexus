# 🎨 AlumniConnect Design Library

This directory contains standalone, editable design components exported from Figma. Each design is fully customizable and can be used independently of the main application.

## 📁 Available Designs

### 1. **SplashScreenDesign.tsx**
Mobile splash screen with UCU logo and status indicators.

**Features:**
- University logo display
- iOS-style status bar
- Home indicator
- Customizable colors and layout

**Props:**
```tsx
{
  logoSrc?: string;
  logoAlt?: string;
  bgColor?: string;
  showStatusBar?: boolean;
  showHomeIndicator?: boolean;
}
```

---

### 2. **RegistrationDesign.tsx**
Mobile-first registration form layout.

**Features:**
- Multi-field form layout
- Logo header
- Status bar and navigation
- Customizable input fields
- Submit button with styling

**Props:**
```tsx
{
  logoSrc?: string;
  title?: string;
  subtitle?: string;
  primaryColor?: string;
  buttonText?: string;
  showBackButton?: boolean;
  onSubmit?: () => void;
  onBack?: () => void;
}
```

---

### 3. **StudentLoginDesign.tsx**
Student/Alumni login form design.

**Features:**
- Single input field layout
- Login icon integration
- Help text display
- Back button navigation
- Customizable labels and placeholders

**Props:**
```tsx
{
  logoSrc?: string;
  title?: string;
  subtitle?: string;
  inputLabel?: string;
  inputPlaceholder?: string;
  buttonText?: string;
  primaryColor?: string;
  showBackButton?: boolean;
  onLogin?: (value: string) => void;
  onBack?: () => void;
}
```

---

### 4. **AdminLoginDesign.tsx**
Admin portal login form with enhanced security styling.

**Features:**
- Username and password fields
- Shield icon for security emphasis
- Security notice display
- Admin-specific styling
- Help links

**Props:**
```tsx
{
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
```

---

### 5. **DashboardDesign.tsx**
Mobile dashboard layout with stats and quick actions.

**Features:**
- User profile header
- Statistics cards with icons
- Quick action buttons
- Bottom navigation
- Customizable metrics

**Props:**
```tsx
{
  userName?: string;
  userEmail?: string;
  userAvatar?: string;
  activeMentorships?: number;
  upcomingSessions?: number;
  totalMentors?: number;
  primaryColor?: string;
  accentColor?: string;
}
```

---

## 🎯 How to Use

### Basic Usage

```tsx
import { SplashScreenDesign } from './designs/SplashScreenDesign';

function App() {
  return <SplashScreenDesign />;
}
```

### Custom Styling

```tsx
import { RegistrationDesign } from './designs/RegistrationDesign';

function CustomRegistration() {
  return (
    <RegistrationDesign
      title="Join Our Platform"
      subtitle="Create your account today"
      primaryColor="bg-blue-600"
      buttonText="Sign Up Now"
      onSubmit={() => console.log('Form submitted')}
    />
  );
}
```

### Combining Designs

```tsx
import { useState } from 'react';
import { SplashScreenDesign } from './designs/SplashScreenDesign';
import { StudentLoginDesign } from './designs/StudentLoginDesign';

function OnboardingFlow() {
  const [showSplash, setShowSplash] = useState(true);

  if (showSplash) {
    return <SplashScreenDesign />;
  }

  return (
    <StudentLoginDesign
      onLogin={(value) => console.log('Login:', value)}
    />
  );
}
```

---

## 🎨 Customization Guide

### Colors

All designs accept color props using Tailwind CSS classes:

```tsx
// Primary button color
primaryColor="bg-blue-600"

// Background color
bgColor="bg-gradient-to-br from-blue-500 to-purple-600"

// Accent color
accentColor="bg-green-500"
```

### Layout Modifications

Each design file includes inline comments marked with `EDIT:` showing where you can customize:

```tsx
{/* EDIT: Change logo size and positioning */}
<div className="px-6 pt-[108px]">
  <img src={logoSrc} className="w-full h-[81px]" />
</div>
```

### Adding/Removing Elements

Components are modular. You can easily add or remove sections:

```tsx
// Remove status bar
<SplashScreenDesign showStatusBar={false} />

// Remove back button
<StudentLoginDesign showBackButton={false} />
```

---

## 📱 Mobile-First Design

All designs are optimized for mobile screens (375px width) but will adapt to larger screens:

- Maximum width: `375px`
- Centered on larger screens: `mx-auto`
- Touch-friendly interactions
- iOS-style elements (status bar, home indicator)

---

## 🔧 Common Customizations

### Change Logo

```tsx
import myLogo from './assets/my-logo.png';

<RegistrationDesign logoSrc={myLogo} />
```

### Update Primary Color

```tsx
// In globals.css
:root {
  --primary: #your-color-here;
}

// Or directly in component
<StudentLoginDesign primaryColor="bg-[#your-color]" />
```

### Modify Typography

```tsx
// Edit in the component file
<h1 className="font-bold text-[24px] text-black">
  Your Custom Title
</h1>
```

### Add New Form Fields

```tsx
// In RegistrationDesign.tsx, add after existing fields
<FormField 
  label="Phone Number" 
  placeholder="+256 XXX XXX XXX" 
  type="tel" 
/>
```

---

## 🎭 Design Tokens

### Spacing Scale
- `pt-[108px]` - Large top padding (logo section)
- `pt-12` - Medium top padding (headers)
- `px-6` - Horizontal container padding
- `gap-4` - Standard gap between elements

### Border Radius
- `rounded-[8px]` - Input fields, buttons
- `rounded-[12px]` - Cards, containers
- `rounded-[100px]` - Fully rounded (indicators, pills)

### Typography
- Title: `text-[20px] font-semibold`
- Subtitle: `text-[14px] font-medium`
- Input: `text-[14px]`
- Button: `text-[14px] font-semibold`

---

## 🚀 Best Practices

1. **Keep Designs Consistent**: Use the same color scheme across all designs
2. **Test on Mobile**: Always test on actual mobile devices
3. **Maintain Spacing**: Follow the existing spacing patterns
4. **Use Props**: Pass data through props rather than hardcoding
5. **Document Changes**: Add comments when modifying designs

---

## 📦 Integration with Main App

These designs can be integrated into your main application:

```tsx
// Import in App.tsx
import { SplashScreenDesign } from './designs/SplashScreenDesign';

// Use with existing logic
function App() {
  const [showSplash, setShowSplash] = useState(true);

  useEffect(() => {
    setTimeout(() => setShowSplash(false), 2500);
  }, []);

  if (showSplash) return <SplashScreenDesign />;
  
  return <MainApp />;
}
```

---

## 🎓 Learning Resources

### Key Files to Study
- `/imports/svg-*.ts` - SVG path definitions
- `/styles/globals.css` - Color tokens and global styles
- `/components/ui/` - Reusable UI components

### Figma Import Structure
Each design maintains the exact structure from Figma:
- Precise positioning with absolute/relative layouts
- Original spacing and sizing values
- SVG paths for icons and graphics
- Layer hierarchy preserved in JSX

---

## 💡 Tips & Tricks

### Quick Color Change
```bash
# Find and replace across all design files
# From: bg-primary
# To: bg-your-color
```

### Responsive Adjustments
```tsx
// Add responsive classes
className="text-[20px] md:text-[24px] lg:text-[28px]"
```

### Dark Mode Support
```tsx
// Add dark mode classes
className="bg-white dark:bg-gray-900 text-black dark:text-white"
```

---

## 📝 License

These design components are part of the AlumniConnect project and follow the same license terms.

---

## 🆘 Support

For questions or issues with these designs:
1. Check inline comments marked with `EDIT:`
2. Review the usage examples in each file
3. Consult the main project documentation

---

**Happy Designing! 🎨✨**
