/**
 * STANDALONE FRAME: Student Login
 * 
 * View this frame independently at /prototype/frames/login-student
 */

import LoginStudent from '../../imports/LoginStudent';

export default function LoginStudentFrame() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-8">
      <div className="relative">
        {/* Frame Label */}
        <div className="absolute -top-12 left-0 bg-white px-4 py-2 rounded-lg shadow-md">
          <h2 className="font-semibold text-gray-900">Student/Alumni Login</h2>
          <p className="text-xs text-gray-600">Figma Import: LoginStudent.tsx</p>
        </div>

        {/* Device Frame */}
        <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-[375px]" style={{ height: '812px' }}>
          <LoginStudent />
        </div>

        {/* Frame Info */}
        <div className="absolute -bottom-16 left-0 right-0 text-center">
          <p className="text-sm text-gray-600">
            Frame 3 of 7 • Authentication
          </p>
        </div>
      </div>
    </div>
  );
}
