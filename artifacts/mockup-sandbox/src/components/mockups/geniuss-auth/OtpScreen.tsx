import React, { useState, useEffect } from 'react';
import { Mail, ArrowLeft } from 'lucide-react';
import './_group.css';

export function OtpScreen() {
  const [code, setCode] = useState(['4', '8', '2', '', '', '']);
  const [timeLeft, setTimeLeft] = useState(165); // 2:45
  const activeIndex = 3;

  useEffect(() => {
    if (timeLeft > 0) {
      const timerId = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
      return () => clearTimeout(timerId);
    }
  }, [timeLeft]);

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const timeStr = `0${mins}:${secs < 10 ? '0' : ''}${secs}`;

  return (
    <div className="geniuss-mobile-screen bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center relative">
        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-full transition-colors absolute left-4">
          <ArrowLeft className="w-6 h-6" />
        </button>
      </div>

      <div className="flex-1 px-6 pt-10 pb-8 flex flex-col items-center">
        {/* Animated Icon */}
        <div className="relative mb-8">
          <div className="w-20 h-20 bg-[#58CC02]/10 rounded-full flex items-center justify-center relative animate-pulse-ring z-10">
            <Mail className="w-10 h-10 text-[#58CC02]" strokeWidth={2.5} />
          </div>
        </div>

        <h2 className="text-2xl font-[900] text-gray-800 mb-3 text-center">Check your email 📧</h2>
        <p className="text-gray-500 font-bold text-center text-[16px] mb-10 px-4">
          We sent a 6-digit code to <br />
          <span className="text-[#58CC02]">student@example.com</span>
        </p>

        {/* OTP Inputs */}
        <div className="flex gap-2 w-full justify-center mb-10">
          {code.map((digit, i) => (
            <div 
              key={i}
              className={`w-[46px] h-[56px] rounded-xl flex items-center justify-center text-2xl font-[900] bg-gray-50 border-2 transition-all ${
                i === activeIndex 
                  ? 'border-[#58CC02] bg-white shadow-[0_0_0_4px_rgba(88,204,2,0.1)]' 
                  : digit 
                    ? 'border-gray-200 text-gray-800' 
                    : 'border-transparent text-gray-300'
              }`}
            >
              {digit}
              {i === activeIndex && (
                <div className="w-0.5 h-6 bg-[#58CC02] animate-pulse"></div>
              )}
            </div>
          ))}
        </div>

        {/* Timer */}
        <div className="flex flex-col items-center mb-auto">
          <div className="relative w-16 h-16 flex items-center justify-center mb-4">
             <svg className="w-full h-full transform -rotate-90">
              <circle cx="32" cy="32" r="28" stroke="#F3F4F6" strokeWidth="4" fill="none" />
              <circle 
                cx="32" cy="32" r="28" 
                stroke="#FFC800" 
                strokeWidth="4" 
                fill="none" 
                strokeLinecap="round"
                strokeDasharray="176"
                strokeDashoffset={176 - (176 * (timeLeft / 165))}
                style={{ transition: 'stroke-dashoffset 1s linear' }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-gray-600 font-[800] text-sm">{timeStr}</span>
            </div>
          </div>
          
          <button className={`font-[800] text-sm uppercase tracking-wide px-6 py-3 rounded-xl border-2 ${
            timeLeft === 0 
              ? 'border-gray-200 text-[#58CC02] hover:bg-gray-50' 
              : 'border-transparent text-gray-400 bg-gray-50'
          }`}>
            Resend Code
          </button>
        </div>

        {/* Bottom Actions */}
        <div className="w-full mt-10">
          <button className="geniuss-btn-primary mb-4 opacity-50 cursor-not-allowed">
            Verify & Continue
          </button>
          <p className="text-center text-sm font-bold text-gray-400">
            Didn't receive it? Check spam folder
          </p>
        </div>
      </div>
    </div>
  );
}
