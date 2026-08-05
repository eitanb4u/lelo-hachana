import React, { useState, useEffect, useCallback } from 'react';
import { 
  Sparkles, 
  ChevronDown, 
  Settings, 
  Play, 
  Pause, 
  RotateCcw, 
  Volume2, 
  VolumeX, 
  X,
  Check,
  HelpCircle
} from 'lucide-react';
import { TOPICS, CATEGORIES } from './data/topics';
import { soundManager } from './utils/audioSynth';
import confetti from 'canvas-confetti';

export default function App() {
  // State
  const [topics] = useState(TOPICS);
  const [activeMode, setActiveMode] = useState('off_the_cuff'); // 'off_the_cuff' | 'deep_research'
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [currentTopic, setCurrentTopic] = useState(null);
  const [hasSpun, setHasSpun] = useState(false);
  
  // UI states
  const [isSpinning, setIsSpinning] = useState(false);
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Timer states
  const [timerDuration, setTimerDuration] = useState(60); // 60s default
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [isTimerActive, setIsTimerActive] = useState(false);

  // Filter topics based on mode and category
  const filteredTopics = topics.filter(t => {
    if (t.mode && t.mode !== activeMode && activeMode !== 'off_the_cuff') return false;
    if (selectedCategory !== 'general' && t.category !== selectedCategory) return false;
    return true;
  });

  const poolToUse = filteredTopics.length > 0 ? filteredTopics : topics;

  // Spin Topic Handler
  const handleSpin = useCallback(() => {
    if (isSpinning || poolToUse.length === 0) return;

    setHasSpun(true);
    setIsSpinning(true);
    let spinCount = 0;
    const totalSpins = 18;
    let delay = 40;

    const runStep = () => {
      const randomIdx = Math.floor(Math.random() * poolToUse.length);
      setCurrentTopic(poolToUse[randomIdx]);
      soundManager.playSpinTick(1 + (spinCount / totalSpins) * 0.4);

      spinCount++;
      if (spinCount < totalSpins) {
        if (spinCount > 10) delay += 20;
        if (spinCount > 14) delay += 45;
        setTimeout(runStep, delay);
      } else {
        const finalIdx = Math.floor(Math.random() * poolToUse.length);
        const finalTopic = poolToUse[finalIdx];
        setCurrentTopic(finalTopic);
        setIsSpinning(false);

        soundManager.playLandingChime();
        try {
          confetti({
            particleCount: 35,
            spread: 50,
            origin: { y: 0.5 },
            colors: ['#e49479', '#eb9f85', '#225e4c', '#f2ebe5']
          });
        } catch (e) {}
      }
    };

    runStep();
  }, [isSpinning, poolToUse]);

  // Spacebar to spin
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.code === 'Space' && e.target.tagName !== 'INPUT' && e.target.tagName !== 'TEXTAREA') {
        e.preventDefault();
        handleSpin();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleSpin]);

  // Timer countdown hook
  useEffect(() => {
    let interval = null;
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isTimerRunning && timeLeft === 0) {
      setIsTimerRunning(false);
      soundManager.playTimerComplete();
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeLeft]);

  // Start Timer
  const handleStartTimer = () => {
    soundManager.playClick();
    setTimeLeft(timerDuration);
    setIsTimerActive(true);
    setIsTimerRunning(true);
  };

  const handlePauseResumeTimer = () => {
    soundManager.playClick();
    setIsTimerRunning(!isTimerRunning);
  };

  const handleResetTimer = () => {
    soundManager.playClick();
    setIsTimerRunning(false);
    setIsTimerActive(false);
    setTimeLeft(timerDuration);
  };

  const currentCategoryObj = CATEGORIES.find(c => c.id === selectedCategory) || CATEGORIES[0];

  const formatTimer = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen relative flex flex-col justify-between items-center px-4 pt-4 pb-12 z-10 selection:bg-[#e49479] selection:text-[#1f120c]">
      
      {/* Ambient Glow Orbs Background */}
      <div className="bg-ambient-glow" />

      {/* TOP-RIGHT INFO BUTTON */}
      <button
        onClick={() => {
          soundManager.playClick();
          setIsInfoOpen(true);
        }}
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-medium text-stone-300 hover:text-white transition-all shadow-sm backdrop-blur-md hover:scale-105 active:scale-95 animate-entrance-header"
        title="מה זה ללא הכנה?"
      >
        <HelpCircle className="w-4 h-4 text-[#e49479]" />
        <span className="hidden sm:inline">מה זה "ללא הכנה"?</span>
      </button>

      {/* TOP HEADER WITH ENTRANCE ANIMATION */}
      <header className="pt-8 sm:pt-12 md:pt-14 flex flex-col items-center text-center space-y-2 z-20 animate-entrance-header">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight font-serif-title text-[#f2ebe5] hover:scale-105 transition-transform cursor-default">
          ללא הכנה
        </h1>
        
        {/* Instagram Creator Pill Badge */}
        <a
          href="https://www.instagram.com/eitan_beg/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 text-xs font-semibold text-stone-300 hover:text-white transition-all shadow-sm hover:scale-105 active:scale-95 group"
          title="פתח פרופיל אינסטגרם של eitan_beg"
        >
          <svg className="w-3.5 h-3.5 fill-current text-stone-300 group-hover:text-[#e49479] transition-colors" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
          <span className="font-mono tracking-tight text-[13px] [direction:ltr] inline-block">@eitan_beg</span>
        </a>
      </header>

      {/* CENTER WORKSPACE CONTAINER WITH STAGGERED ANIMATIONS */}
      <main className="w-full max-w-3xl flex flex-col items-center justify-center my-auto z-20 space-y-6 sm:space-y-8 text-center">
        
        {/* MODE TOGGLE PILLS */}
        <div className="flex flex-col items-center space-y-2 animate-entrance-modes">
          <div className="flex items-center gap-2 bg-black/40 p-1.5 rounded-full border border-white/10 backdrop-blur-xl shadow-xl">
            <button
              onClick={() => {
                soundManager.playClick();
                setActiveMode('off_the_cuff');
              }}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeMode === 'off_the_cuff'
                  ? 'bg-[#e49479] text-[#1c120e] shadow-lg shadow-[#e49479]/25 font-extrabold scale-105'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>🧠</span>
              <span>שליפה מהירה</span>
            </button>

            <button
              onClick={() => {
                soundManager.playClick();
                setActiveMode('deep_research');
              }}
              className={`flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold transition-all duration-200 ${
                activeMode === 'deep_research'
                  ? 'bg-[#e49479] text-[#1c120e] shadow-lg shadow-[#e49479]/25 font-extrabold scale-105'
                  : 'text-stone-300 hover:text-white hover:bg-white/5'
              }`}
            >
              <span>🔍</span>
              <span>מחקר מעמיק</span>
            </button>
          </div>

          <p className="text-xs text-stone-400 font-sans tracking-wide">
            {activeMode === 'off_the_cuff' 
              ? 'הכנה מינימלית. נסה לחשוב ולדבר על הרגליים.'
              : 'נושאים מעמיקים לבניית ארגומנטציה ונאום סדור.'}
          </p>
        </div>

        {/* CATEGORY DROPDOWN */}
        <div className="relative animate-entrance-category">
          <button
            onClick={() => {
              soundManager.playClick();
              setIsCategoryDropdownOpen(!isCategoryDropdownOpen);
            }}
            className="flex items-center gap-2 bg-white/5 border border-white/10 hover:border-white/20 px-4.5 py-1.5 rounded-full text-xs font-medium text-stone-200 backdrop-blur-md transition-all hover:scale-105 active:scale-95 shadow-sm"
          >
            <span>{currentCategoryObj.icon}</span>
            <span>{currentCategoryObj.label}</span>
            <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${isCategoryDropdownOpen ? 'rotate-180' : ''}`} />
          </button>

          {isCategoryDropdownOpen && (
            <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-56 max-h-64 overflow-y-auto bg-[#1a211d] border border-white/15 rounded-2xl shadow-2xl py-1.5 z-30 backdrop-blur-2xl animate-dropdown">
              {CATEGORIES.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    soundManager.playClick();
                    setSelectedCategory(cat.id);
                    setIsCategoryDropdownOpen(false);
                  }}
                  className={`w-full text-right px-4 py-2.5 text-xs font-medium transition-colors flex items-center justify-between ${
                    selectedCategory === cat.id
                      ? 'bg-[#e49479]/20 text-[#e49479] font-bold'
                      : 'text-stone-300 hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span>{cat.icon}</span>
                    <span>{cat.label}</span>
                  </div>
                  {selectedCategory === cat.id && <Check className="w-3.5 h-3.5 text-[#e49479]" />}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* MAIN TOPIC DISPLAY */}
        <div className="flex flex-col items-center text-center space-y-3 px-4 min-h-[140px] justify-center animate-entrance-topic">
          
          <span className="text-[11px] font-sans font-bold uppercase tracking-[0.25em] text-[#e49479]">
            {isTimerActive ? (timeLeft === 0 ? 'הזמן נגמר!' : 'מדבר') : (hasSpun ? 'מוכן' : 'לחץ להגרלה')}
          </span>

          <h2 
            key={hasSpun ? (currentTopic ? currentTopic.id : 'spinning') : 'initial'}
            className={`text-4xl sm:text-5xl md:text-6xl font-bold font-serif-title text-[#f3ede8] leading-tight ${
              isSpinning ? 'opacity-30 scale-95 blur-[1px]' : 'animate-topic-pop'
            }`}
          >
            {hasSpun ? (currentTopic ? currentTopic.title : 'טוען נושא...') : 'תתחיל לסובב'}
          </h2>

        </div>

        {/* BOTTOM ACTION BUTTONS */}
        {!isTimerActive ? (
          <div className="flex items-center gap-3 pt-2 animate-entrance-buttons">
            {/* SPIN BUTTON */}
            <button
              onClick={handleSpin}
              disabled={isSpinning}
              className={`bg-[#e49479] hover:bg-[#eb9f85] text-[#1c120e] font-bold text-sm px-8 py-2.5 rounded-full transition-all duration-200 shadow-lg shadow-[#e49479]/25 flex items-center gap-2 btn-spin-glow ${
                isSpinning ? 'opacity-80 scale-95' : 'hover:scale-105 active:scale-95'
              }`}
            >
              <span>סובב</span>
            </button>

            {/* START TIMER BUTTON */}
            <button
              onClick={handleStartTimer}
              className="bg-white/5 border border-white/12 hover:border-white/25 hover:bg-white/10 text-[#e2d9d2] font-semibold text-sm px-6 py-2.5 rounded-full transition-all duration-200 backdrop-blur-md hover:scale-105 active:scale-95"
            >
              התחל טיימר {timerDuration / 60} דקה
            </button>

            {/* SETTINGS GEAR BUTTON */}
            <button
              onClick={() => {
                soundManager.playClick();
                setIsSettingsOpen(true);
              }}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/12 hover:border-white/25 hover:bg-white/10 text-stone-300 flex items-center justify-center transition-all backdrop-blur-md hover:scale-105 active:scale-95"
              title="הגדרות"
            >
              <Settings className="w-4 h-4" />
            </button>
          </div>
        ) : (
          /* ACTIVE TIMER OVERLAY DISPLAY */
          <div className="flex flex-col items-center space-y-4 bg-black/50 border border-white/12 p-6 rounded-3xl backdrop-blur-2xl w-full max-w-sm shadow-2xl animate-topic-pop">
            <span className="text-4xl font-mono font-bold text-[#e49479]">
              {formatTimer(timeLeft)}
            </span>

            <div className="flex items-center gap-3">
              <button
                onClick={handlePauseResumeTimer}
                className="bg-[#e49479] text-[#1c120e] px-6 py-2 rounded-full font-bold text-xs flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
              >
                {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isTimerRunning ? 'השהה' : 'המשך'}</span>
              </button>

              <button
                onClick={handleResetTimer}
                className="bg-white/10 border border-white/15 text-stone-200 p-2 rounded-full hover:scale-105 active:scale-95 transition-all"
                title="איפוס"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </main>

      {/* FOOTER (Positioned gracefully at the bottom) */}
      <footer className="absolute bottom-4 inset-x-0 text-center text-xs text-stone-500 font-sans z-20 tracking-wide">
        ללא הכנה • מאת <a href="https://www.instagram.com/eitan_beg/" target="_blank" rel="noopener noreferrer" className="text-stone-400 hover:text-[#e49479] underline transition-colors">@eitan_beg</a> • לחץ <strong>Space</strong> להגרלת נושא חדש
      </footer>

      {/* INFO MODAL */}
      {isInfoOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-lg bg-[#19201c] border border-white/15 rounded-3xl p-6 md:p-8 relative text-stone-200 animate-topic-pop max-h-[90vh] overflow-y-auto">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#e49479]" />
                <h3 className="font-bold text-lg font-serif-title text-[#f2ebe5]">מה זה "ללא הכנה"?</h3>
              </div>
              <button
                onClick={() => setIsInfoOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs md:text-sm leading-relaxed text-stone-300">
              <p>
                <strong className="text-[#e49479]">ללא הכנה</strong> הוא כלי מיוחד לפיתוח ותרגול <strong>דיבור בשליפה (Impromptu Speaking)</strong>, מחשבה מהירה על הרגליים ויכולת להסביר מושגים מורכבים במדע, מתמטיקה, מדעי המחשב, פיזיקה, כימיה, פילוסופיה וכלכלה.
              </p>

              {/* Modes Difference Section */}
              <div className="p-4 rounded-2xl bg-black/40 border border-white/10 space-y-3">
                <h4 className="font-bold text-[#e49479] text-xs uppercase tracking-wider">מה ההבדל בין מצבי התרגול?</h4>
                
                <div className="space-y-2.5 text-xs">
                  <div className="border-b border-white/10 pb-2.5">
                    <strong className="text-stone-100 flex items-center gap-1.5 mb-1 font-bold">
                      <span>🧠</span> שליפה מהירה (Off the Cuff)
                    </strong>
                    <p className="text-stone-400 leading-relaxed">
                      מיועד לתרגול דיבור ספונטני מיידי ללא זמן תכנון – חושבים ומדברים על הרגליים בפרק זמן קצר (דקה 1) מול קהל או מצלמה.
                    </p>
                  </div>

                  <div>
                    <strong className="text-stone-100 flex items-center gap-1.5 mb-1 font-bold">
                      <span>🔍</span> מחקר מעמיק (Deep Research)
                    </strong>
                    <p className="text-stone-400 leading-relaxed">
                      מסנן ומציג נושאים אקדמיים ומדעיים מורכבים יותר המיועדים לבניית <strong>נאום סדור, ארגומנטציה מובנית ופרזנטציה</strong> (2 עד 5 דקות).
                    </p>
                  </div>
                </div>
              </div>

              {/* How to Practice Section */}
              <div className="p-4 rounded-2xl bg-black/30 border border-white/10 space-y-2">
                <h4 className="font-bold text-[#e49479] text-xs uppercase tracking-wider">איך לתרגל?</h4>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-stone-300">
                  <li>לחץ על <strong>סובב</strong> (או על מקש <strong>Space</strong>) כדי להגריל נושא.</li>
                  <li>בחר מצב: <strong>שליפה מהירה</strong> או <strong>מחקר מעמיק</strong>.</li>
                  <li>לחץ על <strong>התחל טיימר</strong> ונסה להסביר את הנושא בצורה הקולחת והברורה ביותר!</li>
                </ol>
              </div>

              <p className="text-xs text-stone-400 border-t border-white/10 pt-3">
                המערכת מכילה מאגר ענק של למעלה מ-300 מושגים מדעיים, מתמטיים ואקדמיים להעשרת הידע ופיתוח מיומנות הדיבור בעברית.
              </p>
            </div>

          </div>
        </div>
      )}

      {/* SETTINGS MODAL */}
      {isSettingsOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#19201c] border border-white/15 rounded-3xl p-6 relative text-stone-200 animate-topic-pop">
            
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-5">
              <h3 className="font-bold text-base font-serif-title">הגדרות</h3>
              <button
                onClick={() => setIsSettingsOpen(false)}
                className="p-1 rounded-full text-stone-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Timer Duration Selection */}
            <div className="space-y-4 mb-6">
              <label className="text-xs font-semibold text-stone-400 block">זמן טיימר ברירת מחדל:</label>
              <div className="grid grid-cols-4 gap-2">
                {[60, 120, 180, 300].map(seconds => (
                  <button
                    key={seconds}
                    onClick={() => {
                      soundManager.playClick();
                      setTimerDuration(seconds);
                      setTimeLeft(seconds);
                    }}
                    className={`py-2 rounded-xl text-xs font-bold transition-all border ${
                      timerDuration === seconds
                        ? 'bg-[#e49479] text-[#1c120e] border-[#e49479]'
                        : 'bg-white/5 border-white/10 text-stone-300 hover:bg-white/10'
                    }`}
                  >
                    {seconds / 60} דק׳
                  </button>
                ))}
              </div>
            </div>

            {/* Mute Sound Toggle */}
            <div className="flex items-center justify-between py-3 border-t border-white/10">
              <span className="text-xs font-semibold text-stone-300">צלילי אפקטים</span>
              <button
                onClick={() => {
                  const muted = soundManager.toggleMute();
                  setIsMuted(muted);
                }}
                className={`p-2 rounded-xl border transition-all ${
                  isMuted ? 'bg-white/5 border-white/10 text-stone-500' : 'bg-[#e49479]/20 border-[#e49479]/40 text-[#e49479]'
                }`}
              >
                {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
