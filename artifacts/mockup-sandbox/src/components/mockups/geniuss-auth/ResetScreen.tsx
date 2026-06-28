import React, { useState } from 'react';
import { Mail, Lock, Shield, ArrowLeft } from 'lucide-react';
import './_group.css';

export function ResetScreen() {
  const [step, setStep] = useState(1);
  const [password, setPassword] = useState('');
  const strength = password.length > 0 ? Math.min(Math.floor(password.length / 2), 4) : 0;

  return (
    <div className="geniuss-mobile-screen bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center relative">
        <button 
          className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-full transition-colors absolute left-4 z-10"
          onClick={() => step > 1 && setStep(1)}
        >
          <ArrowLeft className="w-6 h-6" />
        </button>
        
        {/* Progress Steps */}
        <div className="flex-1 flex justify-center items-center gap-2 px-12">
          <div className={`h-2 rounded-full flex-1 ${step >= 1 ? 'bg-[#58CC02]' : 'bg-gray-200'}`}></div>
          <div className={`h-2 rounded-full flex-1 ${step >= 2 ? 'bg-[#58CC02]' : 'bg-gray-200'}`}></div>
          <div className={`h-2 rounded-full flex-1 ${step >= 3 ? 'bg-[#58CC02]' : 'bg-gray-200'}`}></div>
        </div>
      </div>

      <div className="flex-1 relative overflow-hidden">
        {/* Tab 1: Forgot Password */}
        <div className={`absolute inset-0 px-6 pt-6 flex flex-col transition-transform duration-500 ${step === 1 ? 'translate-x-0' : '-translate-x-full opacity-0'}`}>
          <div className="flex flex-col items-center mb-8 animate-slide-up">
            <div className="w-20 h-20 bg-[#FFC800]/10 rounded-full flex items-center justify-center mb-6">
              <div className="relative">
                <Lock className="w-10 h-10 text-[#FFC800]" strokeWidth={2.5} />
                <div className="absolute -top-2 -right-2 bg-white rounded-full p-0.5">
                  <span className="text-xl font-[900] text-[#FFC800]">?</span>
                </div>
              </div>
            </div>
            <h2 className="text-2xl font-[900] text-gray-800 mb-2 text-center">Forgot Password? 🔑</h2>
            <p className="text-gray-500 font-bold text-center text-[15px]">
              Enter your email and we'll send you a reset code
            </p>
          </div>

          <div className="space-y-6 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-6 w-6 text-gray-400" />
              </div>
              <input type="email" className="geniuss-input" placeholder="your@email.com" />
            </div>

            <button className="geniuss-btn-primary" onClick={() => setStep(2)}>
              Send Reset Code
            </button>
          </div>
        </div>

        {/* Tab 2: Reset Password */}
        <div className={`absolute inset-0 px-6 pt-6 flex flex-col transition-transform duration-500 ${step === 2 ? 'translate-x-0' : 'translate-x-full'}`}>
          <div className="flex flex-col items-center mb-8">
            <h2 className="text-2xl font-[900] text-gray-800 mb-2 text-center">Create New Password 🛡️</h2>
            <p className="text-gray-500 font-bold text-center text-[15px]">
              Enter the code sent to your email and pick a new password
            </p>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-gray-700 font-bold mb-2 text-sm ml-1">Reset Code</label>
              <div className="flex gap-2 w-full justify-between">
                {['4', '8', '2', '', '', ''].map((digit, i) => (
                  <div 
                    key={i}
                    className={`w-12 h-14 rounded-xl flex items-center justify-center text-xl font-[900] bg-gray-50 border-2 ${
                      i === 3 
                        ? 'border-[#58CC02] bg-white shadow-[0_0_0_3px_rgba(88,204,2,0.1)]' 
                        : digit 
                          ? 'border-gray-200 text-gray-800' 
                          : 'border-transparent text-gray-300'
                    }`}
                  >
                    {digit}
                    {i === 3 && <div className="w-0.5 h-5 bg-[#58CC02] animate-pulse"></div>}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2">
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Lock className="h-6 w-6 text-gray-400" />
                </div>
                <input 
                  type="password" 
                  className="geniuss-input" 
                  placeholder="New Password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                <div className="flex gap-1 mt-2 px-1">
                  {[1, 2, 3, 4].map(s => (
                    <div 
                      key={s} 
                      className={`h-1.5 flex-1 rounded-full`}
                      style={{ backgroundColor: s <= strength ? (strength > 2 ? '#58CC02' : '#FFC800') : '#E5E7EB' }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Shield className="h-6 w-6 text-gray-400" />
              </div>
              <input type="password" className="geniuss-input" placeholder="Confirm Password" />
            </div>

            <button className="geniuss-btn-primary mt-4">
              Reset Password
            </button>
          </div>
        </div>
      </div>

      {/* Footer Common */}
      <div className="mt-auto py-8 text-center bg-white z-10 relative">
        <button className="text-gray-400 font-[800] uppercase tracking-wide text-sm hover:text-gray-600 transition-colors">
          Back to Login
        </button>
      </div>
    </div>
  );
}
