import React, { useState, useEffect, useCallback } from 'react';
import { X, Heart, Play, Mic } from 'lucide-react';
import './_group.css';

const HappyOwl = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-xl">
    <ellipse cx="60" cy="70" rx="42" ry="48" fill="#58CC02" />
    <ellipse cx="60" cy="82" rx="30" ry="30" fill="#A5ED6E" />
    <circle cx="42" cy="52" r="16" fill="white" />
    <circle cx="78" cy="52" r="16" fill="white" />
    <circle cx="46" cy="54" r="8" fill="#1a1a2e" />
    <circle cx="74" cy="54" r="8" fill="#1a1a2e" />
    <circle cx="49" cy="51" r="2.5" fill="white" />
    <circle cx="77" cy="51" r="2.5" fill="white" />
    <path d="M45 72 Q60 84 75 72" stroke="#2d7a00" strokeWidth="3" fill="none" strokeLinecap="round" />
    <ellipse cx="38" cy="64" rx="7" ry="4" fill="#ff9eb5" opacity="0.6" />
    <ellipse cx="82" cy="64" rx="7" ry="4" fill="#ff9eb5" opacity="0.6" />
    <polygon points="60,62 55,70 65,70" fill="#FFC800" />
    <line x1="42" y1="36" x2="36" y2="28" stroke="#58CC02" strokeWidth="4" strokeLinecap="round" />
    <line x1="78" y1="36" x2="84" y2="28" stroke="#58CC02" strokeWidth="4" strokeLinecap="round" />
    <line x1="60" y1="20" x2="60" y2="10" stroke="#58CC02" strokeWidth="5" strokeLinecap="round" />
  </svg>
);

const SadOwl = () => (
  <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-xl">
    <ellipse cx="60" cy="70" rx="42" ry="48" fill="#4a9fd4" />
    <ellipse cx="60" cy="82" rx="30" ry="30" fill="#7ec8e3" />
    <circle cx="42" cy="52" r="16" fill="white" />
    <circle cx="78" cy="52" r="16" fill="white" />
    <circle cx="46" cy="56" r="8" fill="#1a1a2e" />
    <circle cx="74" cy="56" r="8" fill="#1a1a2e" />
    <circle cx="49" cy="54" r="2.5" fill="white" />
    <circle cx="77" cy="54" r="2.5" fill="white" />
    <path d="M42 38 Q52 32 42 28" stroke="#3a7fa0" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M78 38 Q68 32 78 28" stroke="#3a7fa0" strokeWidth="3" fill="none" strokeLinecap="round" />
    <path d="M45 76 Q60 68 75 76" stroke="#2a6a8a" strokeWidth="3" fill="none" strokeLinecap="round" />
    <polygon points="60,62 55,70 65,70" fill="#FFC800" />
    <ellipse cx="38" cy="67" rx="4" ry="6" fill="#7ec8e3" opacity="0.8" />
    <ellipse cx="82" cy="67" rx="4" ry="6" fill="#7ec8e3" opacity="0.8" />
    <circle cx="40" cy="73" r="3" fill="#a8d8ea" opacity="0.6" />
    <circle cx="84" cy="73" r="3" fill="#a8d8ea" opacity="0.6" />
  </svg>
);

const Confetti = () => {
  const pieces = Array.from({ length: 20 }, (_, i) => ({
    id: i,
    color: ['#58CC02','#FFD700','#ff4b4b','#1cb0f6','#cc2bc7'][i % 5],
    left: `${5 + (i * 4.5) % 90}%`,
    delay: `${(i * 0.08) % 0.8}s`,
    size: 6 + (i % 4) * 3,
  }));
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-50">
      {pieces.map(p => (
        <div
          key={p.id}
          className="absolute top-0 confetti-fall"
          style={{ left: p.left, animationDelay: p.delay }}
        >
          <div style={{ width: p.size, height: p.size, backgroundColor: p.color, borderRadius: p.id % 3 === 0 ? '50%' : '2px', transform: `rotate(${p.id * 17}deg)` }} />
        </div>
      ))}
    </div>
  );
};

type QuestionType = 'mcq' | 'tf' | 'fill' | 'order' | 'listen' | 'speak';

interface Question {
  type: QuestionType;
  prompt: string;
  correctIndex?: number;
  correctWord?: string;
  correctOrder?: string[];
}

const questions: Question[] = [
  { type: 'mcq', prompt: 'What does "boarding pass" mean?', correctIndex: 0 },
  { type: 'tf', prompt: '"A departure" means leaving a place.', correctIndex: 0 },
  { type: 'fill', prompt: 'I need to ___ my luggage at the check-in counter.', correctWord: 'drop' },
  { type: 'order', prompt: 'Arrange these words to form a sentence:', correctOrder: ['Where', 'is', 'the', 'baggage', 'claim', '?'] },
  { type: 'listen', prompt: 'Listen and choose what you hear:', correctIndex: 0 },
  { type: 'speak', prompt: 'Tap and say:' },
];

export function QuizScreen() {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [selectedWord, setSelectedWord] = useState<string | null>(null);
  const [placedWords, setPlacedWords] = useState<string[]>([]);
  const [checkState, setCheckState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [isExiting, setIsExiting] = useState(false);
  const [isEntering, setIsEntering] = useState(false);

  const q = questions[current];
  const progress = ((current) / questions.length) * 100;

  const canCheck = (() => {
    if (q.type === 'mcq' || q.type === 'tf' || q.type === 'listen') return selected !== null;
    if (q.type === 'fill') return selectedWord !== null;
    if (q.type === 'order') return placedWords.length > 0;
    if (q.type === 'speak') return true;
    return false;
  })();

  const handleCheck = () => {
    let correct = false;
    if (q.type === 'mcq' || q.type === 'tf' || q.type === 'listen') {
      correct = selected === q.correctIndex;
    } else if (q.type === 'fill') {
      correct = selectedWord === q.correctWord;
    } else if (q.type === 'order') {
      correct = placedWords.join(' ') === (q.correctOrder || []).join(' ');
    } else if (q.type === 'speak') {
      correct = true;
    }
    setCheckState(correct ? 'correct' : 'wrong');
  };

  const handleContinue = useCallback(() => {
    setIsExiting(true);
    setTimeout(() => {
      setCheckState('idle');
      setSelected(null);
      setSelectedWord(null);
      setPlacedWords([]);
      setIsExiting(false);
      setIsEntering(true);
      setCurrent(c => (c + 1) % questions.length);
      setTimeout(() => setIsEntering(false), 400);
    }, 350);
  }, []);

  useEffect(() => {
    if (checkState === 'correct' || checkState === 'wrong') {
      const t = setTimeout(handleContinue, 2200);
      return () => clearTimeout(t);
    }
  }, [checkState, handleContinue]);

  const fillWords = ['check', 'drop', 'collect', 'find', 'lose', 'weigh'];
  const bankWords = ['the', 'baggage', 'claim', '?'];

  return (
    <div className="w-[390px] h-[844px] bg-white flex flex-col font-sans relative overflow-hidden shrink-0 shadow-2xl rounded-[2.5rem] border-8 border-gray-900 mx-auto" style={{ fontFamily: 'Nunito, sans-serif' }}>

      {/* Quiz Header */}
      <div className="px-4 pt-6 pb-3 flex items-center gap-3 bg-white z-20">
        <button className="text-gray-400 hover:text-gray-600">
          <X className="w-7 h-7" strokeWidth={3} />
        </button>
        <div className="flex-1 bg-gray-200 h-4 rounded-full overflow-hidden">
          <div
            className="bg-[#58CC02] h-full rounded-full transition-all duration-700 relative"
            style={{ width: `${Math.max(4, progress)}%` }}
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-white/30 rounded-t-full" />
          </div>
        </div>
        <div className="flex items-center text-red-500 font-bold text-[15px]">
          <Heart className="w-6 h-6 fill-red-500 mr-1" />
          5
        </div>
      </div>

      {/* Question counter */}
      <div className="px-4 pb-1 text-xs font-bold text-gray-400 uppercase tracking-widest">
        Question {current + 1} / {questions.length}
      </div>

      {/* Main Content */}
      <div
        className={`flex-1 overflow-y-auto px-4 py-4 bg-white flex flex-col transition-all duration-300 ${
          isExiting ? 'opacity-0 translate-x-8' : isEntering ? 'opacity-0 -translate-x-6' : 'opacity-100 translate-x-0'
        }`}
      >

        {/* MCQ */}
        {q.type === 'mcq' && (
          <div className="flex flex-col h-full">
            <div className="text-sm font-bold text-[#58CC02] uppercase tracking-wide mb-2">Multiple Choice</div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-6">{q.prompt}</h2>
            <div className="grid grid-cols-2 gap-3 mb-auto">
              {[
                { label: 'A ticket to fly', emoji: '🎫' },
                { label: 'A passport', emoji: '🛂' },
                { label: 'A piece of luggage', emoji: '🧳' },
                { label: 'A gate number', emoji: '🔢' },
              ].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => checkState === 'idle' && setSelected(i)}
                  disabled={checkState !== 'idle'}
                  className={`p-3 rounded-2xl border-2 text-center font-bold text-[14px] transition-all ${
                    checkState !== 'idle' && selected === i && i === q.correctIndex
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : checkState !== 'idle' && selected === i && i !== q.correctIndex
                      ? 'border-[#ff4b4b] bg-[#ffdfe0] text-[#ff4b4b]'
                      : checkState !== 'idle' && i === q.correctIndex
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : selected === i
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : 'border-gray-200 text-gray-700 bg-white'
                  }`}
                >
                  <div className="w-12 h-12 mx-auto mb-2 bg-gray-100 rounded-xl flex items-center justify-center text-2xl">
                    {opt.emoji}
                  </div>
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* True / False */}
        {q.type === 'tf' && (
          <div className="flex flex-col h-full">
            <div className="text-sm font-bold text-[#58CC02] uppercase tracking-wide mb-2">True or False</div>
            <div className="flex items-start gap-3 mb-auto">
              <div className="w-16 h-16 shrink-0 mt-1">
                <svg viewBox="0 0 100 100" className="w-full h-full">
                  <ellipse cx="50" cy="58" rx="34" ry="38" fill="#58CC02" />
                  <ellipse cx="50" cy="68" rx="24" ry="24" fill="#A5ED6E" />
                  <circle cx="36" cy="44" r="12" fill="white" />
                  <circle cx="64" cy="44" r="12" fill="white" />
                  <circle cx="39" cy="46" r="6" fill="#1a1a2e" />
                  <circle cx="61" cy="46" r="6" fill="#1a1a2e" />
                  <polygon points="50,54 45,61 55,61" fill="#FFC800" />
                </svg>
              </div>
              <div className="bg-gray-100 p-4 rounded-2xl rounded-tl-none border-2 border-gray-200 text-lg font-bold text-gray-700 flex-1 mt-2">
                "{q.prompt}"
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-6">
              {['✅ True', '❌ False'].map((label, i) => (
                <button
                  key={i}
                  onClick={() => checkState === 'idle' && setSelected(i)}
                  disabled={checkState !== 'idle'}
                  className={`py-5 rounded-2xl border-2 text-center font-extrabold text-xl transition-all ${
                    checkState !== 'idle' && selected === i && i === q.correctIndex
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : checkState !== 'idle' && selected === i
                      ? 'border-[#ff4b4b] bg-[#ffdfe0] text-[#ff4b4b]'
                      : checkState !== 'idle' && i === q.correctIndex
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02] opacity-70'
                      : selected === i
                      ? i === 0 ? 'border-[#1cb0f6] bg-[#dff4ff] text-[#1cb0f6]' : 'border-[#ff4b4b] bg-[#ffdfe0] text-[#ff4b4b]'
                      : 'border-gray-200 text-gray-700 bg-white'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Fill in the Blank */}
        {q.type === 'fill' && (
          <div className="flex flex-col h-full">
            <div className="text-sm font-bold text-[#58CC02] uppercase tracking-wide mb-2">Fill in the Blank</div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-6">{q.prompt}</h2>
            <div className="text-xl font-bold text-gray-700 mb-8 leading-relaxed">
              I need to{' '}
              <span className={`inline-block min-w-[80px] text-center border-b-4 mx-2 px-2 pb-1 transition-all ${
                selectedWord
                  ? checkState === 'correct' ? 'border-[#58CC02] text-[#58CC02]' : checkState === 'wrong' ? 'border-[#ff4b4b] text-[#ff4b4b]' : 'border-[#58CC02] text-[#58CC02]'
                  : 'border-gray-400 text-gray-400'
              }`}>
                {selectedWord || '______'}
              </span>{' '}
              my luggage at the check-in counter.
            </div>
            <div className="mt-auto grid grid-cols-3 gap-3">
              {fillWords.map((word) => (
                <button
                  key={word}
                  onClick={() => checkState === 'idle' && setSelectedWord(word)}
                  disabled={checkState !== 'idle'}
                  className={`py-3 px-2 rounded-xl border-2 text-center font-bold text-[15px] transition-all shadow-sm ${
                    selectedWord === word
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : 'border-gray-200 text-gray-700 bg-white'
                  }`}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Word Ordering */}
        {q.type === 'order' && (
          <div className="flex flex-col h-full">
            <div className="text-sm font-bold text-[#58CC02] uppercase tracking-wide mb-2">Word Order</div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-4">{q.prompt}</h2>
            <div className="min-h-[80px] flex flex-wrap gap-2 items-start content-start border-b-4 border-dashed border-gray-200 pb-4 mb-4">
              {placedWords.map((word, i) => (
                <button
                  key={i}
                  onClick={() => {
                    if (checkState !== 'idle') return;
                    setPlacedWords(pw => pw.filter((_, idx) => idx !== i));
                  }}
                  className="py-2 px-3 rounded-xl border-2 border-[#58CC02] bg-[#e5f8d3] text-[#58CC02] font-bold text-[15px] shadow-sm"
                >
                  {word}
                </button>
              ))}
              {placedWords.length === 0 && (
                <span className="text-gray-300 font-bold text-sm mt-2">Tap words below to build your sentence</span>
              )}
            </div>
            <div className="flex flex-wrap gap-2 mt-auto">
              {['Where', 'is', ...bankWords].filter(w => !placedWords.includes(w)).map((word, i) => (
                <button
                  key={i}
                  onClick={() => checkState === 'idle' && setPlacedWords(pw => [...pw, word])}
                  disabled={checkState !== 'idle'}
                  className="py-2 px-3 rounded-xl border-2 border-gray-200 font-bold text-[15px] text-gray-700 bg-white shadow-sm"
                >
                  {word}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Listening */}
        {q.type === 'listen' && (
          <div className="flex flex-col h-full">
            <div className="text-sm font-bold text-[#58CC02] uppercase tracking-wide mb-2">Listening</div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-8">{q.prompt}</h2>
            <div className="flex flex-col items-center justify-center mb-8">
              <button className="w-20 h-20 bg-[#1cb0f6] rounded-full flex items-center justify-center shadow-[0_5px_0_0_#1899d6] mb-6">
                <Play className="w-9 h-9 text-white fill-white ml-1" />
              </button>
              <div className="flex items-center gap-1 h-8">
                {[1, 2, 3, 4, 3, 2, 4, 1, 2, 3].map((h, i) => (
                  <div key={i} className="w-2 bg-[#1cb0f6] rounded-full animate-sound-wave" style={{ animationDelay: `${i * 0.1}s`, height: `${h * 7}px` }} />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-3 mt-auto">
              {['Where is the gate?', 'When is the flight?', 'Where is the bag?'].map((opt, i) => (
                <button
                  key={i}
                  onClick={() => checkState === 'idle' && setSelected(i)}
                  disabled={checkState !== 'idle'}
                  className={`py-4 px-5 rounded-2xl border-2 text-left font-bold text-[16px] transition-all ${
                    checkState !== 'idle' && selected === i && i === q.correctIndex
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : checkState !== 'idle' && selected === i
                      ? 'border-[#ff4b4b] bg-[#ffdfe0] text-[#ff4b4b]'
                      : checkState !== 'idle' && i === q.correctIndex
                      ? 'border-[#58CC02] bg-[#e5f8d3] text-[#58CC02]'
                      : selected === i
                      ? 'border-[#1cb0f6] bg-[#dff4ff] text-[#1cb0f6]'
                      : 'border-gray-200 text-gray-700 bg-white'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Speaking */}
        {q.type === 'speak' && (
          <div className="flex flex-col h-full text-center">
            <div className="text-sm font-bold text-[#58CC02] uppercase tracking-wide mb-2">Speaking</div>
            <h2 className="text-xl font-extrabold text-gray-800 mb-3">{q.prompt}</h2>
            <div className="text-2xl font-bold text-gray-600 mb-2 px-4">"Where is the gate?"</div>
            <div className="flex-1 flex flex-col items-center justify-center">
              <div className="relative mb-6">
                <div className="absolute inset-0 rounded-full bg-[#58CC02] animate-pulse-ring opacity-25" style={{ transform: 'scale(1.5)' }} />
                <div className="absolute inset-0 rounded-full bg-[#58CC02] animate-pulse-ring opacity-15" style={{ transform: 'scale(2)', animationDelay: '0.3s' }} />
                <button className="relative z-10 w-28 h-28 bg-[#58CC02] rounded-full flex items-center justify-center shadow-[0_7px_0_0_#46a302]">
                  <Mic className="w-12 h-12 text-white" />
                </button>
              </div>
              <div className="text-gray-400 font-bold uppercase tracking-widest text-sm">Tap to record</div>
            </div>
          </div>
        )}

      </div>

      {/* Check Button */}
      <div className="px-4 pb-6 pt-2 bg-white z-20">
        <button
          onClick={handleCheck}
          disabled={!canCheck || checkState !== 'idle'}
          className={`w-full py-4 rounded-2xl font-extrabold text-lg uppercase tracking-wide transition-all ${
            canCheck && checkState === 'idle'
              ? 'bg-[#58CC02] text-white shadow-[0_5px_0_0_#46a302] active:translate-y-[5px] active:shadow-none'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          Check
        </button>
      </div>

      {/* Correct Feedback Panel */}
      {checkState === 'correct' && (
        <>
          {<Confetti />}
          <div className={`absolute bottom-0 left-0 right-0 bg-[#d7ffb8] z-40 rounded-t-3xl border-t-4 border-[#58CC02] transition-all duration-350 ${isExiting ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}
            style={{ animation: isExiting ? undefined : 'slideUpPanel 0.35s cubic-bezier(0.34,1.56,0.64,1)' }}>
            <div className="px-6 pt-5 pb-7">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 shrink-0">
                  <HappyOwl />
                </div>
                <div>
                  <div className="font-extrabold text-[#58CC02] text-2xl">Excellent! 🎉</div>
                  <div className="text-[#46a302] font-bold text-sm">+10 XP earned</div>
                </div>
              </div>
              <button
                onClick={handleContinue}
                className="w-full py-4 text-lg bg-[#58CC02] text-white rounded-2xl font-extrabold uppercase tracking-wide shadow-[0_4px_0_0_#46a302] active:translate-y-1 active:shadow-none transition-all"
              >
                Continue →
              </button>
            </div>
          </div>
        </>
      )}

      {/* Wrong Feedback Panel */}
      {checkState === 'wrong' && (
        <div className={`absolute bottom-0 left-0 right-0 bg-[#ffdfe0] z-40 rounded-t-3xl border-t-4 border-[#ff4b4b] transition-all duration-350 ${isExiting ? 'translate-y-full opacity-0' : 'translate-y-0 opacity-100'}`}
          style={{ animation: isExiting ? undefined : 'slideUpPanel 0.35s cubic-bezier(0.34,1.56,0.64,1)' }}>
          <div className="px-6 pt-5 pb-7">
            <div className="flex items-center gap-4 mb-3">
              <div className="w-16 h-16 shrink-0">
                <SadOwl />
              </div>
              <div>
                <div className="font-extrabold text-[#ff4b4b] text-2xl">Incorrect 😢</div>
                <div className="text-[#cc3333] font-bold text-sm">Correct answer below ↓</div>
              </div>
            </div>
            {q.type === 'mcq' && (
              <div className="bg-white rounded-xl px-4 py-2 mb-3 border border-red-200 text-sm font-bold text-gray-700">
                ✅ Correct: <span className="text-[#58CC02]">A ticket to fly 🎫</span>
              </div>
            )}
            {q.type === 'tf' && (
              <div className="bg-white rounded-xl px-4 py-2 mb-3 border border-red-200 text-sm font-bold text-gray-700">
                ✅ Correct: <span className="text-[#58CC02]">True</span>
              </div>
            )}
            {q.type === 'fill' && (
              <div className="bg-white rounded-xl px-4 py-2 mb-3 border border-red-200 text-sm font-bold text-gray-700">
                ✅ Correct: <span className="text-[#58CC02]">"drop"</span>
              </div>
            )}
            <button
              onClick={handleContinue}
              className="w-full py-4 text-lg bg-[#ff4b4b] text-white rounded-2xl font-extrabold uppercase tracking-wide shadow-[0_4px_0_0_#cc3333] active:translate-y-1 active:shadow-none transition-all"
            >
              Got it →
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
