import React, { useState } from 'react';
import { Home, Dumbbell, Trophy, User, Flame, Gem, Heart, Star, Check } from 'lucide-react';
import './_group.css';

export function HomeScreen() {
  return (
    <div className="w-[390px] h-[844px] bg-white flex flex-col font-sans relative overflow-hidden shrink-0 shadow-2xl rounded-[2.5rem] border-8 border-gray-900 mx-auto">
      {/* Top Bar */}
      <div className="flex items-center justify-between px-4 py-3 bg-white z-10 sticky top-0 border-b border-gray-100">
        <div className="flex items-center gap-1 font-bold text-gray-400">
          <div className="w-8 h-6 flex items-center justify-center bg-gray-100 rounded-md text-xl cursor-pointer">
            🇪🇸
          </div>
        </div>
        
        <div className="flex items-center gap-3 font-bold text-[15px]">
          <div className="flex items-center text-orange-500">
            <Flame className="w-5 h-5 fill-orange-500 mr-1" />
            42
          </div>
          <div className="flex items-center text-blue-400">
            <Gem className="w-5 h-5 fill-blue-400 mr-1" />
            1,240
          </div>
          <div className="flex items-center text-red-500">
            <Heart className="w-5 h-5 fill-red-500 mr-1" />
            5
          </div>
        </div>
      </div>

      {/* Main Content (Scrollable) */}
      <div className="flex-1 overflow-y-auto pb-24 relative bg-gray-50/50">
        
        {/* Daily Goal & Mascot Section */}
        <div className="px-5 py-6">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex-1 relative duo-card">
              <div className="text-gray-500 font-bold text-sm uppercase tracking-wide mb-2">Daily Goal</div>
              <div className="flex items-center gap-3">
                <div className="w-full bg-gray-200 h-4 rounded-full overflow-hidden">
                  <div className="bg-[#58CC02] h-full rounded-full w-[76%] relative">
                    <div className="absolute top-0 left-0 right-0 h-1 bg-white/30 rounded-t-full"></div>
                  </div>
                </div>
                <div className="font-bold text-gray-700 text-sm whitespace-nowrap">23 / 30</div>
              </div>
            </div>
            
            <div className="w-[120px] h-[120px] ml-2 shrink-0 animate-float-mascot flex items-end justify-center pb-2">
              <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                {/* Body */}
                <ellipse cx="50" cy="55" rx="35" ry="40" fill="#58CC02" />
                {/* Belly */}
                <ellipse cx="50" cy="65" rx="25" ry="25" fill="#A5ED6E" />
                
                {/* Eyes */}
                <circle cx="35" cy="40" r="12" fill="white" />
                <circle cx="65" cy="40" r="12" fill="white" />
                
                {/* Pupils */}
                <circle cx="38" cy="40" r="6" fill="black" />
                <circle cx="62" cy="40" r="6" fill="black" />
                
                {/* Eye highlights */}
                <circle cx="40" cy="38" r="2" fill="white" />
                <circle cx="60" cy="38" r="2" fill="white" />
                
                {/* Beak */}
                <path d="M45 48 L55 48 L50 55 Z" fill="#FFC800" />
                
                {/* Wings */}
                <path d="M15 50 Q 5 60 15 75 Z" fill="#58CC02" />
                <path d="M85 50 Q 95 60 85 75 Z" fill="#58CC02" className="animate-wave-wing" />
                
                {/* Feet */}
                <path d="M35 90 Q 30 100 45 95 Z" fill="#FFC800" />
                <path d="M65 90 Q 70 100 55 95 Z" fill="#FFC800" />
              </svg>
            </div>
          </div>
          
          <div className="relative mb-8 text-center bg-white p-4 rounded-2xl border-2 border-gray-200 shadow-sm">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-4 h-4 bg-white border-t-2 border-l-2 border-gray-200 rotate-45"></div>
            <p className="font-bold text-gray-700 text-lg">You're doing great! Keep it up!</p>
          </div>
        </div>

        {/* Skill Tree - Unit 1 */}
        <div className="px-5 mb-8">
          <div className="bg-[#58CC02] rounded-3xl p-5 mb-6 text-white relative overflow-hidden duo-card">
            <div className="relative z-10">
              <h2 className="font-bold text-2xl mb-1">Unit 1</h2>
              <p className="font-medium text-white/90">Travel & Directions</p>
            </div>
            <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/20 rounded-full blur-xl"></div>
            <div className="absolute top-2 right-4 w-12 h-12 bg-white/20 rounded-full blur-md"></div>
          </div>

          <div className="relative py-4 flex flex-col items-center gap-8">
            {/* SVG Path connecting nodes */}
            <svg className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[100px] h-full -z-10 pointer-events-none" preserveAspectRatio="none">
              <path d="M50 40 C 90 90, 10 160, 50 220 C 90 280, 10 350, 50 420 C 90 480, 10 550, 50 620" 
                    fill="none" stroke="#e5e7eb" strokeWidth="12" strokeLinecap="round" />
              <path d="M50 40 C 90 90, 10 160, 50 220 C 90 280, 10 350, 50 360" 
                    fill="none" stroke="#FFC800" strokeWidth="12" strokeLinecap="round" />
            </svg>

            {/* Node 1 - Completed */}
            <div className="relative left-0 animate-bounce-subtle" style={{ animationDelay: '0s' }}>
              <div className="w-[72px] h-[72px] rounded-full bg-[#FFC800] border-b-[6px] border-[#e5a900] flex items-center justify-center cursor-pointer shadow-md">
                <Star className="w-8 h-8 text-white fill-white" />
              </div>
              <div className="absolute -right-12 top-0 bg-white px-2 py-1 rounded-lg font-bold text-xs text-gray-500 shadow-sm border border-gray-200">
                Basics
              </div>
            </div>

            {/* Node 2 - Completed */}
            <div className="relative left-8 animate-bounce-subtle" style={{ animationDelay: '0.2s' }}>
              <div className="w-[72px] h-[72px] rounded-full bg-[#FFC800] border-b-[6px] border-[#e5a900] flex items-center justify-center cursor-pointer shadow-md">
                <Check className="w-8 h-8 text-white" strokeWidth={4} />
              </div>
              <div className="absolute -left-12 top-0 bg-white px-2 py-1 rounded-lg font-bold text-xs text-gray-500 shadow-sm border border-gray-200">
                Greetings
              </div>
            </div>

            {/* Node 3 - Completed */}
            <div className="relative -left-8 animate-bounce-subtle" style={{ animationDelay: '0.4s' }}>
               <div className="w-[72px] h-[72px] rounded-full bg-[#FFC800] border-b-[6px] border-[#e5a900] flex items-center justify-center cursor-pointer shadow-md">
                <Check className="w-8 h-8 text-white" strokeWidth={4} />
              </div>
            </div>

            {/* Node 4 - Current (Active) */}
            <div className="relative left-4">
              <div className="absolute inset-0 bg-[#58CC02] rounded-full animate-pulse-ring opacity-50 blur-sm scale-110"></div>
              <div className="w-[84px] h-[84px] rounded-full bg-[#58CC02] border-b-[8px] border-[#46a302] flex items-center justify-center cursor-pointer shadow-lg relative z-10 animate-bounce-subtle duo-card">
                <Star className="w-10 h-10 text-white fill-white" />
                {/* Crown badge */}
                <div className="absolute -top-3 -right-2 w-8 h-8 bg-[#FFC800] rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                  <span className="text-white text-xs font-bold">1</span>
                </div>
              </div>
              <div className="absolute -left-16 top-6 bg-white px-3 py-2 rounded-xl font-bold text-sm text-[#58CC02] shadow-md border-2 border-[#58CC02]">
                Airport
              </div>
            </div>

            {/* Node 5 - Locked */}
            <div className="relative -left-6">
              <div className="w-[72px] h-[72px] rounded-full bg-gray-200 border-b-[6px] border-gray-300 flex items-center justify-center shadow-inner opacity-80">
                <Star className="w-8 h-8 text-gray-400 fill-gray-400" />
              </div>
            </div>

            {/* Node 6 - Locked */}
            <div className="relative left-6">
              <div className="w-[72px] h-[72px] rounded-full bg-gray-200 border-b-[6px] border-gray-300 flex items-center justify-center shadow-inner opacity-80">
                <Star className="w-8 h-8 text-gray-400 fill-gray-400" />
              </div>
            </div>
            
            {/* Node 7 - Chest (Locked) */}
            <div className="relative left-0 mt-4">
               <div className="w-[80px] h-[80px] rounded-2xl bg-[#ce82ff] border-b-[6px] border-[#a568cc] flex items-center justify-center opacity-80">
                 <div className="w-10 h-8 bg-[#e8b5ff] rounded-t-lg border-2 border-[#f3d9ff]"></div>
              </div>
            </div>

          </div>
        </div>

      </div>

      {/* CTA Button overlay */}
      <div className="absolute bottom-[80px] left-0 right-0 p-4 pointer-events-none">
         <button className="pointer-events-auto w-full py-4 duo-button-primary text-lg shadow-xl animate-pulse-ring relative overflow-hidden group">
           <span className="relative z-10">Continue Learning</span>
           <div className="absolute inset-0 bg-white/20 translate-y-[-100%] group-hover:translate-y-[100%] transition-transform duration-500"></div>
         </button>
      </div>

      {/* Bottom Navigation */}
      <div className="h-[80px] bg-white border-t-2 border-gray-200 flex justify-around items-center px-2 pb-5 z-20 shrink-0">
        <button className="flex flex-col items-center p-2 rounded-xl text-[#58CC02]">
          <Home className="w-7 h-7 mb-1" strokeWidth={3} />
        </button>
        <button className="flex flex-col items-center p-2 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
          <Dumbbell className="w-7 h-7 mb-1" strokeWidth={2.5} />
        </button>
        <button className="flex flex-col items-center p-2 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
          <Trophy className="w-7 h-7 mb-1" strokeWidth={2.5} />
        </button>
        <button className="flex flex-col items-center p-2 rounded-xl text-gray-400 hover:bg-gray-50 hover:text-gray-600 transition-colors">
          <User className="w-7 h-7 mb-1" strokeWidth={2.5} />
        </button>
      </div>
    </div>
  );
}
