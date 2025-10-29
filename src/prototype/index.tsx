/**
 * FIGMA PROTOTYPE VIEWER
 * 
 * Navigate through all imported Figma designs as separate frames
 * Just like clicking through a Figma prototype
 */

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Grid, Maximize2, Monitor, Smartphone } from 'lucide-react';

// Import all Figma frames
import Page1 from '../imports/Page1';
import Registration from '../imports/Registration';
import LoginStudent from '../imports/LoginStudent';
import LoginAdmin from '../imports/LoginAdmin';
import Dashboard from '../imports/Dashboard';
import Mentors from '../imports/Mentors';
import Feed from '../imports/Feed';

interface PrototypeFrame {
  id: string;
  name: string;
  component: React.ComponentType;
  description: string;
  category: 'onboarding' | 'auth' | 'main';
}

const frames: PrototypeFrame[] = [
  {
    id: 'splash',
    name: 'Splash Screen',
    component: Page1,
    description: 'App launch screen with UCU logo',
    category: 'onboarding'
  },
  {
    id: 'registration',
    name: 'Registration',
    component: Registration,
    description: 'Student/Alumni registration form',
    category: 'auth'
  },
  {
    id: 'login-student',
    name: 'Student Login',
    component: LoginStudent,
    description: 'Student/Alumni login screen',
    category: 'auth'
  },
  {
    id: 'login-admin',
    name: 'Admin Login',
    component: LoginAdmin,
    description: 'Admin authentication screen',
    category: 'auth'
  },
  {
    id: 'dashboard',
    name: 'Dashboard',
    component: Dashboard,
    description: 'Main dashboard view',
    category: 'main'
  },
  {
    id: 'mentors',
    name: 'Mentors',
    component: Mentors,
    description: 'Alumni mentors directory',
    category: 'main'
  },
  {
    id: 'feed',
    name: 'Feed',
    component: Feed,
    description: 'Activity feed and updates',
    category: 'main'
  }
];

export default function PrototypeViewer() {
  const [currentFrameIndex, setCurrentFrameIndex] = useState(0);
  const [showGrid, setShowGrid] = useState(false);
  const [deviceMode, setDeviceMode] = useState<'mobile' | 'desktop'>('mobile');
  const [showInfo, setShowInfo] = useState(true);

  const currentFrame = frames[currentFrameIndex];
  const CurrentComponent = currentFrame.component;

  const nextFrame = () => {
    setCurrentFrameIndex((prev) => (prev + 1) % frames.length);
  };

  const prevFrame = () => {
    setCurrentFrameIndex((prev) => (prev - 1 + frames.length) % frames.length);
  };

  const goToFrame = (index: number) => {
    setCurrentFrameIndex(index);
    setShowGrid(false);
  };

  if (showGrid) {
    return (
      <div className="min-h-screen bg-gray-100 p-8">
        {/* Header */}
        <div className="max-w-7xl mx-auto mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Figma Prototype Frames</h1>
              <p className="text-gray-600 mt-1">Click any frame to view in detail</p>
            </div>
            <button
              onClick={() => setShowGrid(false)}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors"
            >
              Close Grid
            </button>
          </div>
        </div>

        {/* Grid View */}
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {frames.map((frame, index) => (
            <button
              key={frame.id}
              onClick={() => goToFrame(index)}
              className="group bg-white rounded-xl shadow-md hover:shadow-xl transition-all overflow-hidden"
            >
              {/* Thumbnail */}
              <div className="relative bg-gray-50 aspect-[9/16] overflow-hidden">
                <div className="absolute inset-0 scale-[0.3] origin-top-left">
                  <frame.component />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-4 left-4 right-4 text-white opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-6 h-6" />
                </div>
              </div>

              {/* Info */}
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-gray-900">{frame.name}</h3>
                  <span className="text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                    {frame.category}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{frame.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-gray-900 flex flex-col">
      {/* Top Bar */}
      <div className="bg-gray-800 border-b border-gray-700 px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setShowGrid(true)}
            className="flex items-center gap-2 px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors"
          >
            <Grid className="w-4 h-4" />
            <span className="text-sm">All Frames</span>
          </button>
          
          <div className="h-6 w-px bg-gray-700" />
          
          <div className="text-white">
            <span className="text-sm text-gray-400">Frame {currentFrameIndex + 1} of {frames.length}</span>
            <h2 className="font-semibold">{currentFrame.name}</h2>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Device Toggle */}
          <div className="flex bg-gray-700 rounded-lg p-1">
            <button
              onClick={() => setDeviceMode('mobile')}
              className={`p-2 rounded transition-colors ${
                deviceMode === 'mobile' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Mobile View"
            >
              <Smartphone className="w-4 h-4" />
            </button>
            <button
              onClick={() => setDeviceMode('desktop')}
              className={`p-2 rounded transition-colors ${
                deviceMode === 'desktop' ? 'bg-primary text-white' : 'text-gray-400 hover:text-white'
              }`}
              title="Desktop View"
            >
              <Monitor className="w-4 h-4" />
            </button>
          </div>

          {/* Info Toggle */}
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="px-3 py-2 bg-gray-700 text-white rounded-lg hover:bg-gray-600 transition-colors text-sm"
          >
            {showInfo ? 'Hide Info' : 'Show Info'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex items-center justify-center p-8 overflow-auto">
        <div className="relative">
          {/* Device Frame */}
          <div
            className={`bg-white rounded-xl shadow-2xl overflow-hidden transition-all ${
              deviceMode === 'mobile' ? 'w-[375px]' : 'w-[1200px]'
            }`}
            style={{
              height: deviceMode === 'mobile' ? '812px' : '800px'
            }}
          >
            <CurrentComponent />
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevFrame}
            className="absolute left-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors flex items-center justify-center"
            title="Previous Frame"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={nextFrame}
            className="absolute right-[-60px] top-1/2 -translate-y-1/2 w-12 h-12 bg-gray-800 text-white rounded-full hover:bg-gray-700 transition-colors flex items-center justify-center"
            title="Next Frame"
          >
            <ChevronRight className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Info Panel */}
      {showInfo && (
        <div className="bg-gray-800 border-t border-gray-700 px-6 py-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-3 gap-6">
              <div>
                <h3 className="text-xs text-gray-400 uppercase mb-2">Frame Name</h3>
                <p className="text-white font-medium">{currentFrame.name}</p>
              </div>
              <div>
                <h3 className="text-xs text-gray-400 uppercase mb-2">Category</h3>
                <p className="text-white font-medium capitalize">{currentFrame.category}</p>
              </div>
              <div>
                <h3 className="text-xs text-gray-400 uppercase mb-2">Description</h3>
                <p className="text-white font-medium">{currentFrame.description}</p>
              </div>
            </div>

            {/* Frame Thumbnails */}
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {frames.map((frame, index) => (
                <button
                  key={frame.id}
                  onClick={() => setCurrentFrameIndex(index)}
                  className={`flex-shrink-0 w-16 h-28 rounded-lg overflow-hidden border-2 transition-all ${
                    index === currentFrameIndex
                      ? 'border-primary shadow-lg'
                      : 'border-gray-700 hover:border-gray-600 opacity-50 hover:opacity-100'
                  }`}
                  title={frame.name}
                >
                  <div className="scale-[0.15] origin-top-left w-[375px] h-[812px]">
                    <frame.component />
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Keyboard Shortcuts Help */}
      <div className="absolute bottom-4 left-4 bg-gray-800/90 text-white px-3 py-2 rounded-lg text-xs">
        <kbd className="bg-gray-700 px-2 py-1 rounded">←</kbd> Previous |{' '}
        <kbd className="bg-gray-700 px-2 py-1 rounded">→</kbd> Next |{' '}
        <kbd className="bg-gray-700 px-2 py-1 rounded">G</kbd> Grid
      </div>
    </div>
  );
}
