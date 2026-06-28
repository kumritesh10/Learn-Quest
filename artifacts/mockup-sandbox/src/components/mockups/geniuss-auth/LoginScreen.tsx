import React, { useState } from 'react';
import { Mail, Lock, Eye, EyeOff, ArrowLeft } from 'lucide-react';
import './_group.css';

export function LoginScreen() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="geniuss-mobile-screen bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center relative">
        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-full transition-colors absolute left-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-6 pt-4 pb-8 flex flex-col">
        {/* Mascot & Welcome */}
        <div className="flex flex-col items-center mb-8 animate-slide-up">
          <div className="w-[80px] h-[80px] mb-4">
            <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-sm">
              <ellipse cx="50" cy="50" rx="40" ry="40" fill="#58CC02" />
              <ellipse cx="50" cy="60" rx="30" ry="25" fill="#A5ED6E" />
              <circle cx="35" cy="40" r="12" fill="white" />
              <circle cx="65" cy="40" r="12" fill="white" />
              <circle cx="38" cy="40" r="6" fill="#111827" />
              <circle cx="62" cy="40" r="6" fill="#111827" />
              <path d="M45 48 L55 48 L50 56 Z" fill="#FFC800" />
            </svg>
          </div>
          <h2 className="text-2xl font-[800] text-gray-800 mb-1">Welcome back! 👋</h2>
          <p className="text-gray-500 font-bold text-[15px]">Sign in to continue your streak</p>
        </div>

        {/* Form */}
        <div className="space-y-5 animate-slide-up" style={{ animationDelay: '0.1s' }}>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Mail className="h-6 w-6 text-gray-400" />
            </div>
            <input 
              type="email" 
              className="geniuss-input"
              placeholder="your@email.com"
            />
          </div>

          <div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-6 w-6 text-gray-400" />
              </div>
              <input 
                type={showPassword ? 'text' : 'password'} 
                className="geniuss-input pr-12"
                placeholder="Password"
              />
              <button 
                type="button"
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
              </button>
            </div>
            <div className="flex justify-end mt-2">
              <button className="text-[#58CC02] font-bold text-sm hover:underline">Forgot password?</button>
            </div>
          </div>

          <button className="geniuss-btn-primary mt-2">
            Log In
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center my-8 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <div className="flex-1 border-t-2 border-gray-100"></div>
          <span className="px-4 text-gray-400 font-bold text-sm uppercase tracking-wider">or continue with</span>
          <div className="flex-1 border-t-2 border-gray-100"></div>
        </div>

        {/* Social */}
        <div className="flex gap-4 animate-slide-up" style={{ animationDelay: '0.3s' }}>
          <button className="geniuss-social-btn bg-white text-gray-700 border-2 border-gray-200 border-b-4 hover:bg-gray-50">
            <svg className="w-6 h-6" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
            </svg>
            Google
          </button>
          <button className="geniuss-social-btn bg-[#111827] text-white border-2 border-[#111827] border-b-4 border-b-black">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.85 3.65-.77 1.54.08 2.66.69 3.39 1.69-3.27 1.77-2.66 6.06.54 7.21-.69 1.68-1.55 3.09-2.66 4.04zm-4.75-13.6c-.16-2.58 2.29-4.74 4.88-4.68.25 2.83-2.69 4.9-4.88 4.68z" />
            </svg>
            Apple
          </button>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-8 text-center animate-slide-up" style={{ animationDelay: '0.4s' }}>
          <p className="text-gray-500 font-bold">
            Don't have an account?{' '}
            <button className="text-[#58CC02] hover:underline">Sign up</button>
          </p>
        </div>
      </div>
    </div>
  );
}
