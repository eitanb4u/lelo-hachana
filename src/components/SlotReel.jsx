import React, { useState, useEffect, useCallback } from 'react';
import { RotateCw, Dices, Keyboard } from 'lucide-react';
import { soundManager } from '../utils/audioSynth';
import confetti from 'canvas-confetti';

export function SlotReel({ 
  topics, 
  currentTopic, 
  onSelectTopic,
  activeMode
}) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [displayedTopic, setDisplayedTopic] = useState(currentTopic);

  // Trigger spin animation
  const handleSpin = useCallback(() => {
    if (isSpinning || !topics || topics.length === 0) return;

    setIsSpinning(true);
    let spinCount = 0;
    const totalSpins = 20; // number of flicks
    let delay = 50; // initial speed ms

    const runSpinStep = () => {
      // Pick random topic from pool
      const randomIdx = Math.floor(Math.random() * topics.length);
      const nextTopic = topics[randomIdx];
      setDisplayedTopic(nextTopic);

      // Play tick sound with pitch shifting
      const progress = spinCount / totalSpins;
      soundManager.playSpinTick(1 + progress * 0.5);

      spinCount++;

      if (spinCount < totalSpins) {
        // Slow down toward the end
        if (spinCount > 12) delay += 25;
        if (spinCount > 16) delay += 50;
        setTimeout(runSpinStep, delay);
      } else {
        // Final landing topic
        const finalIdx = Math.floor(Math.random() * topics.length);
        const finalTopic = topics[finalIdx];
        setDisplayedTopic(finalTopic);
        onSelectTopic(finalTopic);
        setIsSpinning(false);

        // Play landing chime & confetti burst
        soundManager.playLandingChime();
        try {
          confetti({
            particleCount: 40,
            spread: 60,
            origin: { y: 0.6 },
            colors: ['#10b981', '#34d399', '#06b6d4', '#fbbf24']
          });
        } catch (e) {
          // ignore if confetti fails
        }
      }
    };

    runSpinStep();
  }, [isSpinning, topics, onSelectTopic]);

  // Keep displayed topic synced when topic changes externally
  useEffect(() => {
    if (!isSpinning && currentTopic) {
      setDisplayedTopic(currentTopic);
    }
  }, [currentTopic, isSpinning]);

  // Listen to Spacebar key to trigger spin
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

  return (
    <div className="w-full max-w-4xl mx-auto my-4">
      {/* Spinning Container */}
      <div className="flex flex-col items-center">
        
        {/* Spin Big CTA Button */}
        <button
          onClick={handleSpin}
          disabled={isSpinning}
          className={`btn-primary group relative overflow-hidden text-lg md:text-xl py-4 px-8 md:px-12 rounded-full shadow-2xl transition-all ${
            isSpinning ? 'opacity-80 scale-95 cursor-not-allowed' : 'hover:scale-105 active:scale-95'
          }`}
        >
          <div className="flex items-center gap-3 relative z-10">
            <Dices className={`w-6 h-6 text-slate-950 transition-transform duration-500 ${
              isSpinning ? 'animate-spin' : 'group-hover:rotate-180'
            }`} />
            <span className="font-extrabold tracking-wide">
              {isSpinning ? 'מגריל נושא...' : 'סובב נושא (מקש רווח)'}
            </span>
            <RotateCw className={`w-5 h-5 text-slate-950 ${isSpinning ? 'animate-spin' : ''}`} />
          </div>
          {/* Glowing particle effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-0" />
        </button>

        {/* Keyboard Hint */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-2 font-mono">
          <Keyboard className="w-3.5 h-3.5" />
          <span>לחץ על <strong>Space</strong> להגרלת נושא נוסף</span>
        </div>

      </div>
    </div>
  );
}
