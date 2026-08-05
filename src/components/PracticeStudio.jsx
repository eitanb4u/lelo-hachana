import React, { useState, useEffect, useRef } from 'react';
import { 
  Play, 
  Pause, 
  RotateCcw, 
  Mic, 
  Square, 
  Download, 
  Clock, 
  X, 
  CheckCircle2,
  Sparkles,
  HelpCircle,
  Volume2
} from 'lucide-react';
import { soundManager } from '../utils/audioSynth';

export function PracticeStudio({
  topic,
  onClose,
  onFinishSession
}) {
  // Timer Settings
  const [prepTime, setPrepTime] = useState(30); // 30s default prep
  const [speakTime, setSpeakTime] = useState(90); // 90s default speech
  const [phase, setPhase] = useState('idle'); // 'idle' | 'prep' | 'speak' | 'completed'
  const [timeLeft, setTimeLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false);

  // Audio Recording State
  const [isRecording, setIsRecording] = useState(false);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState(null);
  const [audioBlob, setAudioBlob] = useState(null);

  // Canvas Waveform Ref & Audio Nodes
  const canvasRef = useRef(null);
  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);
  const animFrameRef = useRef(null);
  const audioContextRef = useRef(null);
  const analyserRef = useRef(null);
  const mediaStreamRef = useRef(null);

  // Initial timer setup based on topic mode recommendation
  useEffect(() => {
    if (topic && topic.recommendedTime) {
      setSpeakTime(topic.recommendedTime);
    }
  }, [topic]);

  // Main Timer Countdown Loop
  useEffect(() => {
    let timer = null;
    if (isRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      if (phase === 'prep') {
        // Transition from Prep to Speak
        soundManager.playLandingChime();
        setPhase('speak');
        setTimeLeft(speakTime);
      } else if (phase === 'speak') {
        // Timer completed!
        setIsRunning(false);
        setPhase('completed');
        soundManager.playTimerComplete();
        if (isRecording) {
          stopRecording();
        }
      }
    }
    return () => clearInterval(timer);
  }, [isRunning, timeLeft, phase, speakTime, isRecording]);

  // Start Prep Timer
  const handleStartPrep = () => {
    soundManager.playClick();
    setPhase('prep');
    setTimeLeft(prepTime);
    setIsRunning(true);
  };

  // Start Speak Timer directly
  const handleStartSpeak = () => {
    soundManager.playClick();
    setPhase('speak');
    setTimeLeft(speakTime);
    setIsRunning(true);
  };

  const handlePauseResume = () => {
    soundManager.playClick();
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    soundManager.playClick();
    setIsRunning(false);
    setPhase('idle');
    setTimeLeft(prepTime);
  };

  // MediaRecorder Voice Recording Setup
  const startRecording = async () => {
    try {
      soundManager.playRecordBeep(true);
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      mediaStreamRef.current = stream;

      // Audio Context Visualizer
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      audioContextRef.current = audioCtx;
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 64;
      analyserRef.current = analyser;

      const source = audioCtx.createMediaStreamSource(stream);
      source.connect(analyser);

      // MediaRecorder
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const url = URL.createObjectURL(blob);
        setRecordedAudioUrl(url);
        setAudioBlob(blob);
      };

      mediaRecorder.start();
      setIsRecording(true);

      // Start drawing canvas waveform
      drawWaveform();
    } catch (err) {
      alert('נראה שאין גישה למיקרופון בדפדפן. אנא אנוור הרשאות מיקרופון.');
      console.error(err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      soundManager.playRecordBeep(false);
      mediaRecorderRef.current.stop();
      setIsRecording(false);

      if (mediaStreamRef.current) {
        mediaStreamRef.current.getTracks().forEach((track) => track.stop());
      }
      if (animFrameRef.current) {
        cancelAnimationFrame(animFrameRef.current);
      }
    }
  };

  // Real-time Waveform Drawing on Canvas
  const drawWaveform = () => {
    const canvas = canvasRef.current;
    if (!canvas || !analyserRef.current) return;
    const ctx = canvas.getContext('2d');
    const bufferLength = analyserRef.current.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);

    const renderFrame = () => {
      animFrameRef.current = requestAnimationFrame(renderFrame);
      analyserRef.current.getByteFrequencyData(dataArray);

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const barWidth = (canvas.width / bufferLength) * 2;
      let x = 0;

      for (let i = 0; i < bufferLength; i++) {
        const barHeight = (dataArray[i] / 255) * canvas.height;

        ctx.fillStyle = `rgba(16, 185, 129, ${0.4 + (dataArray[i] / 255) * 0.6})`;
        ctx.beginPath();
        ctx.roundRect(x, canvas.height - barHeight, barWidth - 2, barHeight, 4);
        ctx.fill();

        x += barWidth;
      }
    };

    renderFrame();
  };

  // Save practice session to history
  const handleSaveAndClose = () => {
    soundManager.playClick();
    onFinishSession({
      topicId: topic.id,
      topicTitle: topic.title,
      durationSpoken: speakTime - (phase === 'speak' ? timeLeft : 0),
      date: new Date().toISOString(),
      audioUrl: recordedAudioUrl
    });
    onClose();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  // Total duration for progress ring
  const totalPhaseTime = phase === 'prep' ? prepTime : speakTime;
  const progressPercent = totalPhaseTime > 0 ? (timeLeft / totalPhaseTime) * 100 : 0;
  const strokeDashoffset = 283 - (283 * progressPercent) / 100;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-4 overflow-y-auto">
      <div className="w-full max-w-3xl glass-panel p-6 md:p-8 relative my-auto border-emerald-500/30">
        
        {/* Header Close Bar */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-emerald-400" />
            <h3 className="text-lg font-bold text-white">אולפן תרגול דיבור</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current Topic Prompt */}
        <div className="bg-slate-950/80 p-4 md:p-6 rounded-2xl border border-slate-800 mb-6">
          <span className="text-xs font-bold text-emerald-400 block mb-1">נושא הנאום:</span>
          <h4 className="text-lg md:text-xl font-extrabold text-slate-100">{topic.title}</h4>
        </div>

        {/* Timer & Studio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center mb-8">
          
          {/* Circular Countdown Ring */}
          <div className="flex flex-col items-center justify-center relative">
            <svg className="w-48 h-48 md:w-56 md:h-56">
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                className="stroke-slate-800"
                strokeWidth="10"
                fill="transparent"
              />
              <circle
                cx="50%"
                cy="50%"
                r="45%"
                className={`timer-ring-circle ${
                  phase === 'prep' ? 'stroke-amber-400' : 'stroke-emerald-400'
                }`}
                strokeWidth="10"
                fill="transparent"
                strokeDasharray="283"
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Timer Output Text inside circle */}
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-xs uppercase font-mono font-bold text-slate-400 mb-1">
                {phase === 'prep' && '⏳ זמן למחשבה'}
                {phase === 'speak' && '🎙️ זמן דיבור'}
                {phase === 'idle' && 'התרגול מוכן'}
                {phase === 'completed' && '🎉 הנאום הסתיים!'}
              </span>
              <span className="text-4xl md:text-5xl font-black font-mono tracking-tight text-white">
                {formatTime(timeLeft)}
              </span>
            </div>
          </div>

          {/* Time Selector & Microphone Recorder */}
          <div className="flex flex-col gap-4">
            
            {/* Speak Duration Selectors */}
            {phase === 'idle' && (
              <div>
                <label className="text-xs font-bold text-slate-400 block mb-2">זמן דיבור רצוי:</label>
                <div className="grid grid-cols-4 gap-2">
                  {[60, 90, 120, 180].map((seconds) => (
                    <button
                      key={seconds}
                      onClick={() => {
                        soundManager.playClick();
                        setSpeakTime(seconds);
                        setTimeLeft(prepTime);
                      }}
                      className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                        speakTime === seconds
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm'
                          : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
                      }`}
                    >
                      {seconds / 60} דקות
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Primary Action Timer Controls */}
            <div className="flex items-center gap-3">
              {phase === 'idle' && (
                <>
                  <button
                    onClick={handleStartPrep}
                    className="flex-1 btn-secondary py-3 text-amber-300 border-amber-500/30 hover:bg-amber-500/10"
                  >
                    <Clock className="w-4 h-4" />
                    <span>30 שנ׳ מחשבה</span>
                  </button>
                  <button
                    onClick={handleStartSpeak}
                    className="flex-1 btn-primary py-3"
                  >
                    <Play className="w-4 h-4 fill-slate-950" />
                    <span>התחל לדבר</span>
                  </button>
                </>
              )}

              {(phase === 'prep' || phase === 'speak') && (
                <>
                  <button
                    onClick={handlePauseResume}
                    className="flex-1 btn-secondary py-3"
                  >
                    {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    <span>{isRunning ? 'השהה' : 'המשך'}</span>
                  </button>
                  <button
                    onClick={handleReset}
                    className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-400 hover:text-white"
                    title="איפוס"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>

            {/* Live Audio Microphone Recorder Box */}
            <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                  <Mic className={`w-4 h-4 ${isRecording ? 'text-rose-500 animate-pulse' : 'text-slate-400'}`} />
                  <span>הקלטת קול לשמיעה חוזרת</span>
                </span>
                
                {!isRecording ? (
                  <button
                    onClick={startRecording}
                    className="px-3 py-1.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 text-xs font-bold flex items-center gap-1.5 hover:bg-rose-500/20"
                  >
                    <Mic className="w-3.5 h-3.5" />
                    <span>הקלט מיקרופון</span>
                  </button>
                ) : (
                  <button
                    onClick={stopRecording}
                    className="px-3 py-1.5 rounded-xl bg-rose-500 text-slate-950 text-xs font-extrabold flex items-center gap-1.5 mic-recording-pulse"
                  >
                    <Square className="w-3.5 h-3.5 fill-slate-950" />
                    <span>עצור הקלטה</span>
                  </button>
                )}
              </div>

              {/* Realtime Waveform Canvas */}
              <canvas
                ref={canvasRef}
                width={260}
                height={40}
                className="w-full h-10 bg-slate-900/60 rounded-lg border border-slate-800/80"
              />

              {/* Recorded Audio Player & Download */}
              {recordedAudioUrl && (
                <div className="mt-3 pt-3 border-t border-slate-800 flex flex-col gap-2">
                  <span className="text-[11px] text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>ההקלטה מוכנה! אפשר להאזין ולהוריד</span>
                  </span>
                  <audio controls src={recordedAudioUrl} className="w-full h-9 rounded" />
                  <a
                    href={recordedAudioUrl}
                    download={`speech-${topic.id}.webm`}
                    className="text-xs text-slate-400 hover:text-emerald-400 underline flex items-center gap-1 self-end"
                  >
                    <Download className="w-3 h-3" />
                    <span>הורד קובץ שמע</span>
                  </a>
                </div>
              )}
            </div>

          </div>
        </div>

        {/* Footer Finish & Save */}
        <div className="flex items-center justify-between pt-4 border-t border-slate-800">
          <button
            onClick={onClose}
            className="text-xs text-slate-400 hover:text-slate-200"
          >
            סגור ללא שמירה
          </button>

          <button
            onClick={handleSaveAndClose}
            className="btn-primary py-2.5 px-6 text-sm"
          >
            <CheckCircle2 className="w-4 h-4 text-slate-950" />
            <span>סכום אימון ושמור היסטוריה</span>
          </button>
        </div>

      </div>
    </div>
  );
}
