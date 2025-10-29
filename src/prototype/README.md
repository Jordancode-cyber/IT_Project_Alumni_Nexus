# 📱 Figma Prototype Viewer

View and navigate through all Figma-imported designs as interactive prototype frames, just like in Figma!

---

## 🎯 What is This?

This is a **Figma-style prototype viewer** that lets you:

- 🖼️ View all imported Figma designs as separate frames
- 🔄 Navigate between frames with arrow keys or buttons
- 📱 Switch between mobile and desktop views
- 🎨 See all frames in a grid layout
- ⚡ Preview frames in real-time

---

## 📁 Available Frames

### **Onboarding**
1. **Splash Screen** - App launch screen with UCU logo
   - File: `imports/Page1.tsx`
   - Standalone: `prototype/frames/SplashScreen.tsx`

### **Authentication**
2. **Registration** - Student/Alumni registration form
   - File: `imports/Registration.tsx`
   - Standalone: `prototype/frames/Registration.tsx`

3. **Student Login** - Student/Alumni authentication
   - File: `imports/LoginStudent.tsx`
   - Standalone: `prototype/frames/LoginStudent.tsx`

4. **Admin Login** - Admin authentication screen
   - File: `imports/LoginAdmin.tsx`
   - Standalone: `prototype/frames/LoginAdmin.tsx`

### **Main App**
5. **Dashboard** - Main dashboard view
   - File: `imports/Dashboard.tsx`
   - Standalone: `prototype/frames/Dashboard.tsx`

6. **Mentors** - Alumni mentors directory
   - File: `imports/Mentors.tsx`
   - Standalone: `prototype/frames/Mentors.tsx`

7. **Feed** - Activity feed and updates
   - File: `imports/Feed.tsx`
   - Standalone: `prototype/frames/Feed.tsx`

---

## 🚀 How to Use

### **Option 1: Prototype Viewer (Recommended)**

View all frames with navigation controls:

```tsx
import PrototypeViewer from './prototype';

function App() {
  return <PrototypeViewer />;
}
```

**Features:**
- ⬅️➡️ Navigate with arrow buttons or keyboard
- 📊 Grid view to see all frames at once
- 📱💻 Toggle between mobile and desktop views
- ℹ️ Frame information panel
- 🖼️ Thumbnail preview strip

**Keyboard Shortcuts:**
- `←` / `→` - Navigate frames
- `G` - Toggle grid view
- `I` - Toggle info panel

---

### **Option 2: Individual Frames**

View a single frame in isolation:

```tsx
import SplashScreenFrame from './prototype/frames/SplashScreen';

function App() {
  return <SplashScreenFrame />;
}
```

**Available Frame Components:**
- `SplashScreenFrame`
- `RegistrationFrame`
- `LoginStudentFrame`
- `LoginAdminFrame`
- `DashboardFrame`
- `MentorsFrame`
- `FeedFrame`

---

### **Option 3: Direct Import**

Use the original Figma import directly:

```tsx
import Page1 from './imports/Page1';

function App() {
  return <Page1 />;
}
```

---

## 🎨 Viewing Modes

### **Mobile View (Default)**
- Width: 375px
- Height: 812px
- Perfect for mobile prototype testing

### **Desktop View**
- Width: 1200px
- Height: 800px
- For responsive design testing

### **Grid View**
- See all 7 frames simultaneously
- Click any frame to view in detail
- Great for overview and navigation

---

## 🛠️ Customization

### **Add New Frames**

1. Import your Figma design
2. Add to the `frames` array in `/prototype/index.tsx`:

```tsx
{
  id: 'my-frame',
  name: 'My Frame',
  component: MyImportedComponent,
  description: 'Description here',
  category: 'onboarding' | 'auth' | 'main'
}
```

3. Create standalone frame:

```tsx
// /prototype/frames/MyFrame.tsx
import MyImport from '../../imports/MyImport';

export default function MyFrame() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-[375px]" style={{ height: '812px' }}>
        <MyImport />
      </div>
    </div>
  );
}
```

---

### **Customize Viewer Theme**

Edit colors in `/prototype/index.tsx`:

```tsx
// Dark theme (default)
bg-gray-900  // Background
bg-gray-800  // Panels
bg-primary   // Accent color

// Change to light theme
bg-white
bg-gray-100
bg-blue-600
```

---

## 📝 Use Cases

### **1. Design Review**
Share the prototype viewer with stakeholders to review all designs in one place.

### **2. User Testing**
Show individual frames to users for focused feedback.

### **3. Design Documentation**
Use grid view to create visual documentation of all screens.

### **4. Development Reference**
Developers can view exact Figma imports while building.

### **5. Client Presentations**
Present designs in a professional, navigable format.

---

## 🎯 Prototype Flow Suggestions

### **User Onboarding Flow**
1. Splash Screen → Registration → Student Login → Dashboard

### **Admin Flow**
1. Splash Screen → Admin Login → Dashboard

### **Main App Flow**
1. Dashboard → Mentors → Feed

---

## 💡 Tips

### **For Designers**
- ✅ Export frames from Figma and add them to `/imports`
- ✅ Update the prototype viewer with new frames
- ✅ Use grid view for design system documentation

### **For Developers**
- ✅ Reference individual frames while implementing
- ✅ Compare Figma designs with your implementation
- ✅ Use standalone frames for component development

### **For Product Managers**
- ✅ Share prototype viewer URL for stakeholder reviews
- ✅ Use navigation to demonstrate user flows
- ✅ Export grid view screenshots for documentation

---

## 🔗 Integration with Main App

You can integrate the prototype viewer into your main app:

```tsx
// App.tsx
import { useState } from 'react';
import PrototypeViewer from './prototype';
import MainApp from './MainApp';

export default function App() {
  const [showPrototype, setShowPrototype] = useState(false);

  // Toggle with keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'p') {
        e.preventDefault();
        setShowPrototype(prev => !prev);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, []);

  if (showPrototype) {
    return <PrototypeViewer />;
  }

  return <MainApp />;
}
```

Press `Ctrl+P` to toggle prototype viewer!

---

## 📤 Exporting for Figma

To re-import these frames back to Figma:

1. Take screenshots of each frame in mobile view
2. Import screenshots to Figma
3. Link them together as a prototype
4. Or use Figma plugins to convert React → Figma

---

## 🎓 Learning Resources

- **Figma Prototyping**: [figma.com/prototyping](https://figma.com/prototyping)
- **React Components**: All frames are React components
- **Keyboard Navigation**: Built-in for accessibility

---

## 🆘 Troubleshooting

**Frame not displaying?**
- Check the import path in `/prototype/index.tsx`
- Ensure the component exports correctly

**Layout issues?**
- Frames are designed for 375px mobile width
- Check responsive styles if using desktop view

**Navigation not working?**
- Make sure you're using the PrototypeViewer component
- Check browser console for errors

---

## 📊 Structure

```
/prototype
├── index.tsx              # Main prototype viewer
├── frames/               # Standalone frame components
│   ├── SplashScreen.tsx
│   ├── Registration.tsx
│   ├── LoginStudent.tsx
│   ├── LoginAdmin.tsx
│   ├── Dashboard.tsx
│   ├── Mentors.tsx
│   └── Feed.tsx
└── README.md             # This file
```

---

## 🎉 Features Summary

✅ **7 Figma-imported frames** ready to view
✅ **Grid and detail views** for easy navigation  
✅ **Mobile and desktop modes** for responsive testing
✅ **Keyboard shortcuts** for quick navigation
✅ **Standalone frames** for focused viewing
✅ **Professional UI** matching Figma's aesthetic
✅ **Fully customizable** and extensible

---

**Happy Prototyping! 🚀**

View your designs the Figma way, right in your React app.
