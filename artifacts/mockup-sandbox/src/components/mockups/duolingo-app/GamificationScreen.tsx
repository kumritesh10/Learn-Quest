import React from 'react';
import { Shield, Medal, Zap, Star, MessageCircle, Clock, Check, Gift } from 'lucide-react';
import './_group.css';

export function GamificationScreen() {
  return (
    <div className="w-[390px] h-[844px] bg-white flex flex-col font-sans relative overflow-x-hidden overflow-y-auto shrink-0 shadow-2xl rounded-[2.5rem] border-8 border-gray-900 mx-auto">
      
      {/* Top Header */}
      <div className="px-5 pt-8 pb-4 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-md z-20 border-b border-gray-100">
        <h1 className="text-2xl font-extrabold text-gray-800">Profile</h1>
        <button className="text-gray-400 hover:text-gray-600">
          <div className="w-10 h-10 rounded-full border-2 border-gray-200 flex items-center justify-center">
            <span className="font-bold">⚙️</span>
          </div>
        </button>
      </div>

      {/* Profile Section */}
      <div className="px-5 py-6 flex items-center gap-5">
        <div className="relative">
          {/* Avatar */}
          <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center shadow-lg border-4 border-white">
            <span className="text-3xl font-extrabold text-white">JS</span>
          </div>
          {/* Level Badge */}
          <div className="absolute -bottom-2 -right-2 bg-[#FFC800] text-white text-xs font-bold px-3 py-1 rounded-full border-2 border-white shadow-sm flex items-center gap-1">
            <Star className="w-3 h-3 fill-white" />
            Lvl 12
          </div>
        </div>
        
        <div className="flex-1">
          <h2 className="text-2xl font-extrabold text-gray-800 mb-1">John Smith</h2>
          <p className="text-gray-500 font-medium mb-2">Joined March 2024</p>
          <div className="flex gap-2">
            <span className="bg-orange-100 text-orange-500 text-sm font-bold px-2 py-1 rounded-md flex items-center gap-1">
              🔥 42 Day Streak
            </span>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="px-5 mb-8">
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-4 duo-card">
            <div className="w-10 h-10 rounded-full bg-yellow-100 flex items-center justify-center text-xl">
              ⚡
            </div>
            <div>
              <div className="text-xl font-bold text-gray-800">14,250</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide">Total XP</div>
            </div>
          </div>
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex items-center gap-4 duo-card">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-xl">
              🥇
            </div>
            <div>
              <div className="text-lg font-bold text-gray-800 leading-tight">Gold</div>
              <div className="text-xs font-bold text-gray-400 uppercase tracking-wide">League</div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-2 bg-gray-100 w-full mb-6"></div>

      {/* Streak Calendar */}
      <div className="px-5 mb-8">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">Streak</h3>
          <button className="text-[#1cb0f6] font-bold text-sm uppercase tracking-wide">View Calendar</button>
        </div>
        
        <div className="bg-white border-2 border-gray-200 rounded-2xl p-5 duo-card">
          <div className="flex justify-between items-end">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => {
              const isPast = i < 4;
              const isToday = i === 4;
              
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white ${
                    isPast ? 'bg-orange-500 shadow-[0_3px_0_0_#c74e00]' :
                    isToday ? 'bg-orange-500 animate-pulse-ring' :
                    'bg-gray-200'
                  }`}>
                    {isPast ? <Check className="w-5 h-5" strokeWidth={3} /> : 
                     isToday ? <Zap className="w-5 h-5 fill-white" /> : null}
                  </div>
                  <span className={`text-xs font-bold ${isToday ? 'text-orange-500' : 'text-gray-400'}`}>{day}</span>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Daily Quests */}
      <div className="px-5 mb-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Daily Quests</h3>
        
        <div className="flex flex-col gap-3">
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex gap-4 duo-card relative overflow-hidden">
            <div className="w-14 h-14 rounded-xl bg-blue-100 flex items-center justify-center shrink-0">
              <Gift className="w-7 h-7 text-blue-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-2">Complete 3 lessons</h4>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-gray-200 h-3 rounded-full overflow-hidden">
                  <div className="bg-blue-400 h-full rounded-full w-[33%]"></div>
                </div>
                <span className="font-bold text-gray-400 text-sm">1/3</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 flex gap-4 duo-card relative overflow-hidden opacity-60">
             <div className="absolute inset-0 bg-white/50 z-10 flex items-center justify-center">
                <div className="bg-white rounded-full px-4 py-1 font-bold text-gray-500 shadow-sm border border-gray-200 flex items-center gap-1">
                  <Check className="w-4 h-4 text-green-500" /> Completed
                </div>
             </div>
            <div className="w-14 h-14 rounded-xl bg-purple-100 flex items-center justify-center shrink-0">
              <Zap className="w-7 h-7 text-purple-500" />
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-gray-800 mb-2">Earn 50 XP</h4>
              <div className="flex items-center gap-3">
                <div className="flex-1 bg-purple-400 h-3 rounded-full overflow-hidden">
                </div>
                <span className="font-bold text-purple-500 text-sm">50/50</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="px-5 mb-24">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-xl font-bold text-gray-800">Achievements</h3>
          <button className="text-[#1cb0f6] font-bold text-sm uppercase tracking-wide">View All</button>
        </div>

        <div className="grid grid-cols-3 gap-x-3 gap-y-6">
          {[
            { name: "Wildfire", icon: "🔥", color: "bg-orange-100 text-orange-500", level: 3 },
            { name: "Scholar", icon: "📚", color: "bg-blue-100 text-blue-500", level: 5 },
            { name: "Champion", icon: "🏆", color: "bg-yellow-100 text-yellow-600", level: 2 },
            { name: "Sharpshooter", icon: "🎯", color: "bg-red-100 text-red-500", level: 4 },
            { name: "Sociable", icon: "👋", color: "bg-green-100 text-green-500", level: 1 },
            { name: "Weekend", icon: "📅", color: "bg-purple-100 text-purple-500", level: 2 }
          ].map((ach, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              <div className={`w-20 h-20 rounded-3xl ${ach.color} border-b-[6px] border-black/10 flex items-center justify-center text-4xl mb-2 relative`}>
                {ach.icon}
                <div className="absolute -bottom-2 bg-white text-gray-600 text-[10px] font-bold px-2 py-0.5 rounded-full border-2 border-gray-200">
                  Lvl {ach.level}
                </div>
              </div>
              <span className="font-bold text-gray-700 text-sm leading-tight">{ach.name}</span>
            </div>
          ))}
        </div>
      </div>
      
    </div>
  );
}
