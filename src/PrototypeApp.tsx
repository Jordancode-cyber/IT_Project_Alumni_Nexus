/**
 * PROTOTYPE VIEWER APP
 * 
 * A standalone app to view all Figma imports as navigable prototype frames
 * 
 * USAGE:
 * 1. Replace App.tsx default export with this component
 * 2. Or create a separate route for prototype viewing
 * 3. Or toggle between main app and prototype with Ctrl+P
 */

import { useState, useEffect } from 'react';
import PrototypeViewer from './prototype';

export default function PrototypeApp() {
  const [showPrototype, setShowPrototype] = useState(true);

  // Keyboard shortcut to toggle (Ctrl+P or Cmd+P)
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === 'p') {
        e.preventDefault();
        setShowPrototype(prev => !prev);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, []);

  if (!showPrototype) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Prototype Viewer Closed</h1>
          <p className="text-gray-600 mb-6">
            Press <kbd className="bg-gray-200 px-2 py-1 rounded">Ctrl+P</kbd> to reopen
          </p>
          <button
            onClick={() => setShowPrototype(true)}
            className="px-6 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
          >
            Open Prototype Viewer
          </button>
        </div>
      </div>
    );
  }

  return <PrototypeViewer />;
}

/**
 * INTEGRATION OPTIONS:
 * 
 * Option 1: Replace main App.tsx
 * --------------------------------
 * In App.tsx:
 * export { default } from './PrototypeApp';
 * 
 * 
 * Option 2: Side-by-side with main app
 * -------------------------------------
 * import { useState } from 'react';
 * import PrototypeApp from './PrototypeApp';
 * import MainApp from './App';
 * 
 * export default function Root() {
 *   const [mode, setMode] = useState<'app' | 'prototype'>('app');
 *   
 *   return mode === 'prototype' ? <PrototypeApp /> : <MainApp />;
 * }
 * 
 * 
 * Option 3: Route-based
 * ---------------------
 * In your router:
 * <Route path="/prototype" element={<PrototypeApp />} />
 * <Route path="/" element={<MainApp />} />
 */
