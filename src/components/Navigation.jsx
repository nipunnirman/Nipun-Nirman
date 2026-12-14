import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const items = ['Home', 'Projects', 'About', 'Experience', 'Certifications', 'Contact'];

export const Navigation = ({ activeSection, setActiveSection }) => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (item) => {
    const id = item.toLowerCase();
    setActiveSection(id);
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-black/85 backdrop-blur-md border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center justify-between">
        <button onClick={() => go('Home')} className="text-left leading-tight">
          <span className="eyebrow block text-brand font-semibold">AI / ML Engineer</span>
          <span className="eyebrow block text-neutral-300">Full-Stack Engineer</span>
        </button>

        <div className="hidden md:flex items-center gap-7">
          {items.map((item) => (
            <button
              key={item}
              onClick={() => go(item)}
              className={`eyebrow transition-colors hover:text-white ${
                activeSection === item.toLowerCase() ? 'text-white' : 'text-neutral-500'
              }`}
            >
              {item}
            </button>
          ))}
          <span className="eyebrow text-neutral-300 flex items-center gap-2 pl-4 border-l border-white/10">
            Open to work <span className="text-brand text-base leading-none">✦</span>
          </span>
        </div>

        <button className="md:hidden p-2 -mr-2" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-black border-t border-white/5 px-6 py-4 flex flex-col gap-4">
          {items.map((item) => (
            <button key={item} onClick={() => go(item)} className="eyebrow text-left text-neutral-300">
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};
