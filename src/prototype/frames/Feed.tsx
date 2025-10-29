/**
 * STANDALONE FRAME: Activity Feed
 * 
 * View this frame independently at /prototype/frames/feed
 */

import Feed from '../../imports/Feed';

export default function FeedFrame() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="relative">
        {/* Frame Label */}
        <div className="absolute -top-12 left-0 bg-white px-4 py-2 rounded-lg shadow-md">
          <h2 className="font-semibold text-gray-900">Activity Feed</h2>
          <p className="text-xs text-gray-600">Figma Import: Feed.tsx</p>
        </div>

        {/* Device Frame */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-[375px]" style={{ height: '812px' }}>
          <Feed />
        </div>

        {/* Frame Info */}
        <div className="absolute -bottom-16 left-0 right-0 text-center">
          <p className="text-sm text-gray-600">
            Frame 7 of 7 • Main App
          </p>
        </div>
      </div>
    </div>
  );
}
