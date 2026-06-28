import React, { useEffect, useState } from 'react';
import './_group.css';

export function SplashScreen() {
  const [sparkles, setSparkles] = useState<Array<{ id: number; left: string; delay: string; size: string }>>([]);

  useEffect(() => {
    // Generate random sparkles
    const newSparkles = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: `${Math.random() * 100}%`,
      delay: `${Math.random() * 5}s`,
      size: `${Math.random() * 10 + 5}px`
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="geniuss-mobile-screen justify-between" style={{ background: 'linear-gradient(to bottom, #1A3C2B 0%, #58CC02 60%, #FFD700 120%)' }}>
      {/* Background Sparkles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {sparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="absolute bottom-[-20px] bg-white rounded-full opacity-0"
            style={{
              left: sparkle.left,
              width: sparkle.size,
              height: sparkle.size,
              animation: `float-up 4s ease-in infinite`,
              animationDelay: sparkle.delay,
              boxShadow: '0 0 10px rgba(255,255,255,0.8)'
            }}
          />
        ))}
      </div>

      <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-6">
        {/* Wordmark */}
        <div className="relative animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <h1 className="text-6xl font-[900] text-white tracking-tighter drop-shadow-lg" style={{ fontFamily: 'Nunito, sans-serif' }}>
            GENIUS<span className="text-[#FFD700]">S</span>
          </h1>
        </div>

        {/* Mascot */}
        <div className="mt-12 mb-6 animate-float relative" style={{ width: '180px', height: '180px' }}>
          <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-2xl overflow-visible">
            {/* Body */}
            <ellipse cx="50" cy="60" rx="35" ry="35" fill="#58CC02" />
            {/* Belly */}
            <ellipse cx="50" cy="65" rx="25" ry="25" fill="#A5ED6E" />
            
            {/* Eyes */}
            <circle cx="35" cy="45" r="14" fill="white" />
            <circle cx="65" cy="45" r="14" fill="white" />
            
            {/* Pupils */}
            <circle cx="38" cy="45" r="7" fill="#111827" />
            <circle cx="62" cy="45" r="7" fill="#111827" />
            
            {/* Eye highlights */}
            <circle cx="40" cy="42" r="2.5" fill="white" />
            <circle cx="60" cy="42" r="2.5" fill="white" />
            
            {/* Beak */}
            <path d="M45 52 L55 52 L50 62 Z" fill="#FFC800" />
            
            {/* Wings */}
            <path d="M15 55 Q 5 65 15 80 Z" fill="#58CC02" />
            <path d="M85 55 Q 100 40 85 30 Z" fill="#58CC02" style={{ transformOrigin: '85px 55px', animation: 'sparkle 2s ease-in-out infinite alternate' }} />
            
            {/* Feet */}
            <path d="M35 92 Q 30 102 45 97 Z" fill="#FFC800" />
            <path d="M65 92 Q 70 102 55 97 Z" fill="#FFC800" />

            {/* Mortarboard Cap */}
            <g transform="translate(50, 15)">
              <polygon points="0,-10 30,0 0,10 -30,0" fill="#111827" />
              <rect x="-15" y="0" width="30" height="15" fill="#111827" />
              <path d="M0,0 Q10,15 25,20" stroke="#FFD700" strokeWidth="2" fill="none" />
              <circle cx="25" cy="20" r="3" fill="#FFD700" />
            </g>
          </svg>
        </div>

        {/* Tagline */}
        <p className="text-white text-xl font-bold mt-4 tracking-wide opacity-90 animate-slide-up" style={{ animationDelay: '0.4s' }}>
          Learn English. Level Up. 🚀
        </p>
      </div>

      {/* Actions */}
      <div className="w-full px-6 pb-12 relative z-10 animate-slide-up" style={{ animationDelay: '0.6s' }}>
        <button className="w-full bg-white text-[#58CC02] font-[800] text-lg py-4 rounded-2xl mb-4 border-b-4 border-gray-200 active:border-b-0 active:translate-y-1 transition-all uppercase tracking-wide">
          Get Started
        </button>
        <button className="w-full bg-transparent text-white font-[800] text-lg py-4 rounded-2xl border-2 border-white/50 active:bg-white/10 transition-all uppercase tracking-wide">
          I already have an account
        </button>
      </div>
    </div>
  );
}
