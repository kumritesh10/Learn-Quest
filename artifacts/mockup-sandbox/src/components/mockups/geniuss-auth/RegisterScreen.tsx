import React, { useState } from 'react';
import { User, Mail, Lock, Shield, ArrowLeft } from 'lucide-react';
import './_group.css';

export function RegisterScreen() {
  const [ageGroup, setAgeGroup] = useState('Adult');
  const [level, setLevel] = useState('Beginner');
  const [password, setPassword] = useState('');

  const strength = password.length > 0 ? Math.min(Math.floor(password.length / 2), 4) : 0;
  
  return (
    <div className="geniuss-mobile-screen bg-white">
      {/* Header */}
      <div className="px-4 py-4 flex items-center justify-between sticky top-0 bg-white/90 backdrop-blur-sm z-20">
        <button className="w-10 h-10 flex items-center justify-center text-gray-400 hover:bg-gray-100 rounded-full transition-colors">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#58CC02]"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
          <div className="w-2.5 h-2.5 rounded-full bg-gray-200"></div>
        </div>
        <div className="w-10"></div> {/* Spacer */}
      </div>

      <div className="flex-1 overflow-y-auto px-6 pb-8">
        <div className="mb-6 animate-slide-up">
          <h2 className="text-3xl font-[900] text-gray-800 mb-2">Join Geniuss! 🌟</h2>
          <p className="text-gray-500 font-bold text-[16px]">Start your English journey today</p>
        </div>

        <div className="space-y-5">
          {/* Inputs */}
          <div className="space-y-4 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <User className="h-6 w-6 text-gray-400" />
              </div>
              <input type="text" className="geniuss-input" placeholder="Full Name" />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Mail className="h-6 w-6 text-gray-400" />
              </div>
              <input type="email" className="geniuss-input" placeholder="Email Address" />
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Lock className="h-6 w-6 text-gray-400" />
              </div>
              <input 
                type="password" 
                className="geniuss-input" 
                placeholder="Password" 
                value={password}
                onChange={e => setPassword(e.target.value)}
              />
              {/* Strength indicator */}
              <div className="flex gap-1 mt-2 px-1">
                {[1, 2, 3, 4].map(s => (
                  <div 
                    key={s} 
                    className={`h-1.5 flex-1 rounded-full ${s <= strength ? (strength > 2 ? '#58CC02' : '#FFC800') : 'bg-gray-200'}`}
                    style={{ backgroundColor: s <= strength ? (strength > 2 ? '#58CC02' : '#FFC800') : '#E5E7EB' }}
                  />
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <Shield className="h-6 w-6 text-gray-400" />
              </div>
              <input type="password" className="geniuss-input" placeholder="Confirm Password" />
            </div>
          </div>

          {/* Age Group */}
          <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <label className="block text-gray-700 font-bold mb-3">Age Group</label>
            <div className="flex flex-wrap gap-2">
              {['Kids (3-8)', 'Teen (9-17)', 'Student', 'Adult'].map(age => (
                <button
                  key={age}
                  onClick={() => setAgeGroup(age)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all ${
                    ageGroup === age 
                      ? 'bg-[#58CC02]/10 border-[#58CC02] text-[#58CC02]' 
                      : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {age}
                </button>
              ))}
            </div>
          </div>

          {/* English Level */}
          <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
            <label className="block text-gray-700 font-bold mb-3">English Level</label>
            <div className="flex flex-wrap gap-2">
              {['Beginner', 'Elementary', 'Intermediate', 'Advanced'].map(lvl => (
                <button
                  key={lvl}
                  onClick={() => setLevel(lvl)}
                  className={`px-4 py-2.5 rounded-xl font-bold text-sm border-2 transition-all ${
                    level === lvl 
                      ? 'bg-[#58CC02]/10 border-[#58CC02] text-[#58CC02]' 
                      : 'bg-white border-gray-200 text-gray-500 hover:border-gray-300'
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-start gap-3 mt-6 animate-slide-up" style={{ animationDelay: '0.4s' }}>
            <div className="flex items-center h-6">
              <input type="checkbox" className="w-5 h-5 rounded border-gray-300 text-[#58CC02] focus:ring-[#58CC02]" />
            </div>
            <p className="text-gray-500 text-sm font-bold leading-tight">
              I agree to the <span className="text-[#58CC02]">Terms of Service</span> and <span className="text-[#58CC02]">Privacy Policy</span>
            </p>
          </div>

          <div className="mt-8 pt-4 animate-slide-up" style={{ animationDelay: '0.5s' }}>
            <button className="geniuss-btn-primary">
              Create Account
            </button>
            <p className="text-center mt-6 text-gray-500 font-bold">
              Already have an account? <button className="text-[#58CC02] hover:underline">Log in</button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
