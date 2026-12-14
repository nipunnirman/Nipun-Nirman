import React, { useEffect, useState } from 'react';

// Animates the number inside a value like "50+", 14 or "01".
export const CountUp = ({ value, start, duration = 1400 }) => {
  const str = String(value);
  const match = str.match(/^(\D*)(\d+)(.*)$/);
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!match || !start) return;
    const target = parseInt(match[2], 10);
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(target); return; }
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min((now - t0) / duration, 1);
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start]); // eslint-disable-line react-hooks/exhaustive-deps

  if (!match) return <>{str}</>;
  const width = match[2].length;
  return <>{match[1]}{String(n).padStart(width, '0')}{match[3]}</>;
};
