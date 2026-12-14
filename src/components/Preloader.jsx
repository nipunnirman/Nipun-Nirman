import React, { useEffect, useState } from 'react';

const NAME = 'NIPUN NIRMAN';

export const Preloader = ({ onDone }) => {
  const [progress, setProgress] = useState(0);
  const [leaving, setLeaving] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.body.style.overflow = 'hidden';
    const start = performance.now();
    const minTime = reduce ? 200 : 1700;
    let loaded = document.readyState === 'complete';
    const onLoad = () => { loaded = true; };
    window.addEventListener('load', onLoad);

    let raf;
    const tick = (now) => {
      const t = Math.min((now - start) / minTime, 1);
      // ease out, hold at 90% until the page has loaded
      const eased = 1 - Math.pow(1 - t, 3);
      const target = loaded ? eased * 100 : Math.min(eased * 100, 90);
      setProgress(Math.round(target));
      if (t < 1 || !loaded) raf = requestAnimationFrame(tick);
      else {
        setProgress(100);
        setTimeout(() => {
          setLeaving(true);
          document.body.style.overflow = '';
          onDone?.();
          setTimeout(() => setGone(true), 900);
        }, reduce ? 0 : 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('load', onLoad);
      document.body.style.overflow = '';
    };
  }, [onDone]);

  if (gone) return null;

  return (
    <div className={`preloader ${leaving ? 'preloader--leave' : ''}`} aria-hidden="true">
      <div className="preloader-glow" />
      <div className="relative flex flex-col items-center">
        <p className="eyebrow text-neutral-500 mb-5 preloader-fade">Portfolio — {new Date().getFullYear()}</p>
        <h2 className="font-display uppercase text-5xl sm:text-7xl md:text-8xl leading-none flex overflow-hidden">
          {NAME.split('').map((ch, i) => (
            <span
              key={i}
              className="preloader-letter"
              style={{ animationDelay: `${120 + i * 45}ms` }}
            >
              {ch === ' ' ? ' ' : ch}
            </span>
          ))}
        </h2>
        <p className="eyebrow text-brand mt-5 preloader-fade">AI / ML &amp; Full-Stack Engineer</p>
      </div>

      <div className="absolute bottom-10 inset-x-6 md:inset-x-10 flex items-end justify-between gap-6">
        <div className="flex-1 h-px bg-white/10 relative overflow-hidden mb-3">
          <span className="absolute inset-y-0 left-0 bg-brand" style={{ width: `${progress}%` }} />
        </div>
        <span className="font-display text-6xl md:text-8xl leading-none tabular-nums text-white">
          {String(progress).padStart(2, '0')}
          <span className="text-brand text-3xl md:text-4xl align-top">%</span>
        </span>
      </div>
    </div>
  );
};
