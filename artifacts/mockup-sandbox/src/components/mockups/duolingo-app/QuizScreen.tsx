import React, { useState } from 'react';
import { X, Heart, Settings, Play, Mic, CheckCircle2, ChevronRight } from 'lucide-react';
import './_group.css';

export function QuizScreen() {
  const [activeTab, setActiveTab] = useState(0);
  const [selectedMCQ, setSelectedMCQ] = useState<number | null>(1);
  const [selectedTF, setSelectedTF] = useState<number | null>(0);
  
  const tabs = ["MCQ", "T/F", "Fill", "Order", "Listen", "Speak"];

  return (
    <div className="w-[390px] h-[844px] bg-white flex flex-col font-sans relative overflow-hidden shrink-0 shadow-2xl rounded-[2.5rem] border-8 border-gray-900 mx-auto">
      
      {/* Quiz Header */}
      <div className="px-4 pt-6 pb-2 flex items-center gap-4 bg-white z-20 sticky top-0">
        <button className="text-gray-400 hover:text-gray-600">
          <X className="w-7 h-7" strokeWidth={3} />
        </button>
        
        <div className="flex-1 bg-gray-200 h-4 rounded-full overflow-hidden">
          <div className="bg-[#58CC02] h-full rounded-full w-[40%] transition-all duration-500 relative">
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/30 rounded-t-full"></div>
          </div>
        </div>
        
        <div className="flex items-center text-red-500 font-bold text-[15px]">
          <Heart className="w-6 h-6 fill-red-500 mr-1" />
          5
        </div>
      </div>

      {/* Internal Tabs for Showcase */}
      <div className="flex overflow-x-auto gap-2 px-4 py-2 border-b border-gray-100 no-scrollbar">
        {tabs.map((tab, i) => (
          <button 
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${
              activeTab === i 
                ? "bg-blue-100 text-blue-500" 
                : "bg-gray-100 text-gray-500 hover:bg-gray-200"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto px-4 py-6 bg-white flex flex-col">
        
        {/* 1. MCQ */}
        {activeTab === 0 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">What does "boarding pass" mean?</h2>
            
            <div className="grid grid-cols-2 gap-3 mb-auto">
              {['A ticket to fly', 'A passport', 'A piece of luggage', 'A gate number'].map((option, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedMCQ(i)}
                  className={`p-4 rounded-2xl border-2 text-center font-bold text-[15px] transition-all duo-card ${
                    selectedMCQ === i 
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]' 
                      : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50'
                  }`}
                >
                  <div className="w-16 h-16 mx-auto mb-3 bg-gray-100 rounded-xl flex items-center justify-center text-3xl">
                    {['🎫', '🛂', '🧳', '🔢'][i]}
                  </div>
                  {option}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* 2. True / False */}
        {activeTab === 1 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-20 h-20 shrink-0">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-md">
                  <ellipse cx="50" cy="55" rx="35" ry="40" fill="#58CC02" />
                  <ellipse cx="50" cy="65" rx="25" ry="25" fill="#A5ED6E" />
                  <circle cx="35" cy="40" r="12" fill="white" />
                  <circle cx="65" cy="40" r="12" fill="white" />
                  <circle cx="38" cy="40" r="6" fill="black" />
                  <circle cx="62" cy="40" r="6" fill="black" />
                  <path d="M45 48 L55 48 L50 55 Z" fill="#FFC800" />
                </svg>
              </div>
              <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none border-2 border-gray-200 relative text-lg font-medium text-gray-700">
                "A 'departure' means arriving at a destination."
              </div>
            </div>
            
            <div className="flex flex-col gap-4 mt-auto">
              <button 
                onClick={() => setSelectedTF(0)}
                className={`py-5 rounded-2xl border-2 text-center font-bold text-xl transition-all duo-card ${
                  selectedTF === 0 
                    ? 'border-[#1cb0f6] bg-[#dff4ff] text-[#1cb0f6]' 
                    : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50'
                }`}
              >
                True
              </button>
              <button 
                onClick={() => setSelectedTF(1)}
                className={`py-5 rounded-2xl border-2 text-center font-bold text-xl transition-all duo-card ${
                  selectedTF === 1 
                    ? 'border-[#ff4b4b] bg-[#ffdfe0] text-[#ff4b4b]' 
                    : 'border-gray-200 text-gray-700 bg-white hover:bg-gray-50'
                }`}
              >
                False
              </button>
            </div>
          </div>
        )}

        {/* 3. Fill in the Blank */}
        {activeTab === 2 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Fill in the blank</h2>
            
            <div className="text-xl font-medium text-gray-700 mb-12 leading-relaxed">
              I need to <span className="inline-block border-b-2 border-gray-300 w-24 mx-2"></span> my luggage at the check-in counter.
            </div>

            <div className="mt-auto">
              <div className="grid grid-cols-3 gap-3">
                {['check', 'drop', 'collect', 'find', 'lose', 'weigh'].map((word, i) => (
                  <div key={i} className="py-3 px-2 rounded-xl border-2 border-gray-200 text-center font-bold text-[15px] text-gray-700 bg-white shadow-sm cursor-grab active:cursor-grabbing hover:bg-gray-50">
                    {word}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* 4. Word Ordering */}
        {activeTab === 3 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Arrange these words to form a sentence</h2>
            
            <div className="min-h-[120px] flex flex-wrap gap-2 items-start content-start border-b-2 border-dashed border-gray-200 pb-6 mb-6">
               <div className="py-2 px-4 rounded-xl border-2 border-gray-200 font-bold text-[15px] text-gray-700 bg-white shadow-sm cursor-grab">Where</div>
               <div className="py-2 px-4 rounded-xl border-2 border-gray-200 font-bold text-[15px] text-gray-700 bg-white shadow-sm cursor-grab">is</div>
            </div>

            <div className="flex flex-wrap gap-2 justify-center mt-auto">
              {['baggage', 'the', 'claim', '?'].map((word, i) => (
                <div key={i} className="py-2 px-4 rounded-xl border-2 border-gray-200 font-bold text-[15px] text-gray-700 bg-white shadow-sm cursor-grab active:cursor-grabbing hover:bg-gray-50">
                  {word}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. Listening */}
        {activeTab === 4 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-2xl font-bold text-gray-800 mb-12">Listen and choose what you hear</h2>
            
            <div className="flex flex-col items-center justify-center mb-12">
              <button className="w-24 h-24 bg-[#1cb0f6] rounded-full flex items-center justify-center shadow-[0_6px_0_0_#1899d6] active:translate-y-[6px] active:shadow-none transition-all mb-8">
                <Play className="w-10 h-10 text-white fill-white ml-2" />
              </button>
              
              <div className="flex items-center gap-1 h-8">
                {[1, 2, 3, 4, 3, 2, 4, 1].map((h, i) => (
                  <div key={i} className="w-2 bg-[#1cb0f6] rounded-full animate-sound-wave" style={{ animationDelay: `${i * 0.1}s`, height: `${h * 8}px` }}></div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 mt-auto">
              <button className="py-4 px-6 rounded-2xl border-2 border-gray-200 text-left font-bold text-[17px] text-gray-700 bg-white hover:bg-gray-50 duo-card">
                Where is the gate?
              </button>
              <button className="py-4 px-6 rounded-2xl border-2 border-gray-200 text-left font-bold text-[17px] text-gray-700 bg-white hover:bg-gray-50 duo-card">
                When is the flight?
              </button>
            </div>
          </div>
        )}

        {/* 6. Speaking */}
        {activeTab === 5 && (
          <div className="flex flex-col h-full animate-in fade-in slide-in-from-right-4 duration-300 text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-8">Tap and say</h2>
            
            <div className="text-2xl font-medium text-gray-600 mb-16">
              "Where is the gate?"
            </div>

            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative">
                <div className="absolute inset-0 bg-[#58CC02] rounded-full animate-pulse-ring opacity-30 scale-150"></div>
                <button className="relative z-10 w-32 h-32 bg-[#58CC02] rounded-full flex items-center justify-center shadow-[0_8px_0_0_#46a302] active:translate-y-[8px] active:shadow-none transition-all">
                  <Mic className="w-14 h-14 text-white" />
                </button>
              </div>
              
              <div className="mt-12 text-gray-400 font-bold uppercase tracking-widest text-sm">
                Tap to record
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <div className="p-4 border-t-2 border-gray-200 bg-white z-20 pb-8">
        <button className={`w-full py-4 text-lg duo-button-primary ${activeTab === 0 && selectedMCQ !== null ? '' : 'opacity-50 pointer-events-none'}`}>
          Check
        </button>
      </div>

      {/* Example Correct Feedback Overlay (hidden by default) */}
      <div className="hidden absolute bottom-0 left-0 right-0 bg-[#d7ffb8] p-6 pb-10 z-30 rounded-t-3xl border-t-4 border-[#58CC02]">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center text-[#58CC02]">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <div className="font-bold text-[#58CC02] text-2xl">Excellent!</div>
        </div>
        <button className="w-full py-4 text-lg bg-[#58CC02] text-white rounded-2xl font-bold uppercase tracking-wide shadow-[0_4px_0_0_#46a302]">
          Continue
        </button>
      </div>
      
    </div>
  );
}
