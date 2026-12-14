import React from 'react';
import { Mail, Linkedin, Github, Phone, MapPin, ArrowRight } from 'lucide-react';

const rows = [
  { Icon: Mail, label: 'nipunnirman999@gmail.com', href: 'mailto:nipunnirman999@gmail.com' },
  { Icon: Linkedin, label: 'linkedin.com/in/nipun-rathnayaka', href: 'https://www.linkedin.com/in/nipun-rathnayaka-889714250/' },
  { Icon: Github, label: 'github.com/nipunnirman', href: 'https://github.com/nipunnirman' },
  { Icon: Phone, label: '+94 75 710 5455', href: 'tel:+94757105455' },
  { Icon: MapPin, label: 'Badulla, Sri Lanka' },
];

export const ContactSection = () => (
  <section className="relative overflow-hidden py-20 lg:py-24 px-6 lg:px-10 border-t border-white/5">
    <div className="absolute -right-40 -bottom-40 w-[600px] h-[600px] rounded-full bg-brand/10 blur-3xl" aria-hidden="true" />
    <div className="relative max-w-7xl mx-auto grid lg:grid-cols-[1fr_1.1fr_1fr] gap-12 items-center">
      <div data-reveal="left">
        <h2 className="font-display uppercase text-5xl md:text-6xl leading-[0.95]">
          Let's work<br />together <span className="text-brand text-3xl align-top">✦</span>
        </h2>
        <p className="mt-5 text-sm text-neutral-400 leading-relaxed max-w-xs">
          I'm open to new projects, collaborations and opportunities. Let's create something
          intelligent that drives results.
        </p>
        <a href="mailto:nipunnirman999@gmail.com" className="mt-8 inline-flex items-center gap-3 group">
          <span className="w-11 h-11 rounded-full border border-brand grid place-items-center group-hover:bg-brand group-hover:text-black transition-colors">
            <ArrowRight size={17} />
          </span>
          <span className="eyebrow text-brand font-semibold">Start a conversation</span>
        </a>
      </div>

      <ul className="divide-y divide-white/10">
        {rows.map(({ Icon, label, href }) => {
          const inner = (
            <>
              <span className="w-10 h-10 rounded-full border border-brand/60 grid place-items-center shrink-0">
                <Icon size={16} />
              </span>
              <span className="text-sm text-neutral-300 group-hover:text-white transition-colors">{label}</span>
            </>
          );
          return (
            <li key={label} data-reveal style={{ '--d': `${rows.findIndex((r) => r.label === label) * 90}ms` }}>
              {href ? (
                <a
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel="noopener noreferrer"
                  className="group flex items-center gap-4 py-3.5"
                >
                  {inner}
                </a>
              ) : (
                <div className="group flex items-center gap-4 py-3.5">{inner}</div>
              )}
            </li>
          );
        })}
      </ul>

      {/* Laptop mock */}
      <div data-reveal="zoom" style={{ '--d': '200ms' }} className="hidden lg:block" aria-hidden="true">
        <div className="mx-auto w-full max-w-sm">
          <div className="rounded-t-lg border border-white/15 bg-[#0c0c0c] p-2">
            <div className="aspect-[16/10] rounded-sm bg-gradient-to-br from-[#141414] to-[#050505] relative overflow-hidden p-4">
              <div className="absolute right-0 top-0 w-2/5 h-full bg-gradient-to-bl from-brand/80 to-transparent [clip-path:polygon(40%_0,100%_0,100%_100%,0_100%)]" />
              <p className="eyebrow text-neutral-500 text-[8px]">Nipun Nirman</p>
              <p className="font-display uppercase text-2xl leading-[0.95] mt-3 relative">
                I build<br />intelligent<br />systems
              </p>
              <div className="absolute bottom-3 left-4 flex gap-1.5">
                <span className="w-8 h-1 bg-brand" /><span className="w-4 h-1 bg-white/30" /><span className="w-4 h-1 bg-white/30" />
              </div>
            </div>
          </div>
          <div className="h-3 bg-gradient-to-b from-[#2a2a2a] to-[#111] rounded-b-xl mx-[-6%]" />
        </div>
      </div>
    </div>
  </section>
);
