import React, { useState, useEffect, useCallback } from 'react';

interface HeroSectionProps {}

const steps = [
  'Transcript scan',
  'Hook generated',
  'Story compressed',
  'Captions + zoom',
  'Ready to post'
];

const HeroSection: React.FC<HeroSectionProps> = () => {
  const [url, setUrl] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'processing' | 'ready'>('idle');
  const [currentStep, setCurrentStep] = useState(0);

  const isValidYouTubeUrl = (url: string): boolean => {
    const pattern = /^(https?:\/\/)?(www\.)?(youtube\.com\/watch\?v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/;
    return pattern.test(url);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentStep(prev => (prev + 1) % steps.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) {
      setError('Please enter a URL');
      return;
    }
    if (!isValidYouTubeUrl(url)) {
      setError('Please enter a valid YouTube URL');
      return;
    }
    setError('');
    setStatus('processing');
    setTimeout(() => {
      setStatus('ready');
    }, 8000);
  }, [url]);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 py-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-electric-purple/20 via-brand-dark to-brand-mid animate-pulse-slow" />

      <div className="relative z-10 max-w-4xl mx-auto w-full">
        <h1 className="text-4xl md:text-6xl font-bold text-center mb-6 leading-tight" data-text="You already know which video will hit.">
          <span className="block text-white">You already know which video </span>
          <span className="block text-gradient italic">will hit.</span>
        </h1>

        <p className="text-lg md:text-xl text-brand-secondary text-center mb-12 max-w-3xl mx-auto">
          ClipRush AI turns any long video into a hook-driven, story-compressed, multilingual Short in under 90 seconds.
        </p>

        <form onSubmit={handleSubmit} className="w-full max-w-2xl mx-auto mb-8">
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="text"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="Paste YouTube link"
              className={`flex-1 px-6 py-4 rounded-lg text-white bg-brand-mid border-2 transition-all ${
                error ? 'border-red-500' : 'border-transparent focus:border-electric-purple'
              } focus:outline-none focus:ring-2 focus:ring-electric-purple`}
              aria-label="YouTube URL input"
            />
            <button
              type="submit"
              disabled={status === 'processing'}
              className="px-8 py-4 bg-electric-purple hover:bg-electric-purple-light text-white font-semibold rounded-lg transition-all transform hover:scale-105 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed glow-border"
            >
              Paste YouTube link → Activate Auto-Shorts
            </button>
          </div>
          {error && (
            <p className="mt-3 text-red-400 text-sm text-center" role="alert">
              {error}
            </p>
          )}
        </form>

        {status === 'processing' && (
          <div className="text-center mb-6">
            <p className="text-electric-purple-light animate-pulse">Processing your video... (please wait)</p>
          </div>
        )}

        {status === 'ready' && (
          <div className="text-center mb-6">
            <p className="text-green-400 font-bold text-xl animate-bounce" role="status">
              ✓ Ready to post! (Your short is generated)
            </p>
          </div>
        )}

        <div className="mt-12 p-6 bg-brand-mid/50 backdrop-blur-sm rounded-xl border border-white/10">
          <h2 className="text-sm uppercase tracking-widest text-brand-muted mb-6 text-center">
            Live Micro-Demo: A.E.S Engine in Action
          </h2>
          <div className="flex flex-col sm:flex-row justify-between items-center relative gap-4 sm:gap-2">
            <div className="absolute top-1/2 left-0 w-full h-0.5 bg-white/20 -z-10 hidden sm:block" />
            <div
              className="absolute top-1/2 left-0 h-0.5 bg-electric-purple -z-10 transition-all duration-1000"
              style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
            />

            {steps.map((step, idx) => (
              <div
                key={step}
                className={`flex flex-col items-center gap-2 p-3 rounded-lg min-w-[80px] transition-all duration-500 ${
                  currentStep === idx
                    ? 'bg-electric-purple/20 border-2 border-electric-purple scale-105 shadow-[0_0_15px_rgba(123,46,255,0.4)]'
                    : 'opacity-60'
                }`}
              >
                <span
                  className={`text-sm font-medium text-center ${
                    currentStep === idx ? 'text-white active' : 'text-brand-muted'
                  }`}
                >
                  {step}
                </span>
                {currentStep === idx && (
                  <div className="w-2 h-2 rounded-full bg-electric-purple animate-pulse" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
