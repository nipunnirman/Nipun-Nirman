import React from 'react';
import { Github, Linkedin, Mail, MapPin, Download, ArrowUpRight } from 'lucide-react';
import cutout from '../assets/profile-cutout.webp';
import { CountUp } from './CountUp';

const cvUrl = `${import.meta.env.BASE_URL}nipun_nirman_rathnayaka.pdf`;

const Stat = ({ value, label, start }) => (
  <div className="flex items-center gap-5 py-4 border-b border-white/10 last:border-0">
    <span className="font-display text-4xl lg:text-5xl text-brand w-20 leading-none tabular-nums"><CountUp value={value} start={start} /></span>
    <span className="eyebrow text-neutral-400 leading-snug">{label}</span>
  </div>
);

export const HeroSection = ({ stats, loaded }) => (
  <section className="relative md:min-h-screen overflow-hidden grain bg-[#070707]">
    <div className="absolute inset-0 hero-glow" />

    {/* Giant background word */}
    <h1
      aria-hidden="true"
      className="hero-word absolute left-1/2 -translate-x-1/2 top-20 md:top-16 whitespace-nowrap text-[21vw] reveal"
    >
      PORTFOLIO
    </h1>

    {/* Portrait: in the flow on mobile, pinned behind the text on desktop */}
    <div className="relative md:absolute md:inset-x-0 md:bottom-0 flex justify-center pt-[16vw] md:pt-0 pointer-events-none">
      <img
        src={cutout}
        alt="Nipun Nirman Rathnayaka"
        className="h-[60vh] md:h-[86vh] max-h-[980px] w-auto object-contain object-bottom select-none reveal reveal-2"
        style={{ filter: 'drop-shadow(0 30px 60px rgba(0,0,0,.6))' }}
      />
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#070707] to-transparent" />
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10 md:min-h-screen flex flex-col justify-end pb-14 -mt-24 md:mt-0">
      <div className="grid md:grid-cols-[1fr_1fr] lg:grid-cols-[minmax(0,420px)_1fr_minmax(0,280px)] gap-10 items-end">
        {/* Left: intro */}
        <div className="reveal reveal-3">
          <p className="font-script text-5xl md:text-6xl text-white/90 -mb-2">Hello, I'm</p>
          <h2 className="font-display uppercase text-6xl md:text-7xl lg:text-[5.5rem] leading-[0.92] tracking-tight">
            Nipun<br />Nirman
          </h2>
          <p className="mt-5 text-brand font-semibold uppercase tracking-wide text-lg leading-snug">
            AI / ML &amp;<br />Full-Stack Engineer
          </p>
          <p className="mt-4 text-neutral-400 text-sm leading-relaxed max-w-sm">
            I build intelligent, scalable applications that solve real-world problems — from RAG systems
            and ML models to production-ready web apps on the cloud (GCP).
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={cvUrl}
              download
              className="inline-flex items-center gap-2 bg-brand hover:bg-[#5fd3f2] text-black transition-colors px-5 py-3 text-xs font-semibold uppercase tracking-widest"
            >
              <Download size={15} /> Download CV
            </a>
            {[
              { href: 'https://github.com/nipunnirman', Icon: Github, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/nipun-rathnayaka-889714250/', Icon: Linkedin, label: 'LinkedIn' },
              { href: 'mailto:nipunnirman999@gmail.com', Icon: Mail, label: 'Email' },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target={href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                aria-label={label}
                className="w-11 h-11 grid place-items-center border border-white/15 hover:border-brand hover:text-brand transition-colors"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>

          <p className="mt-6 eyebrow text-neutral-400 flex items-center gap-2">
            <MapPin size={14} className="text-brand" /> Badulla, Sri Lanka
          </p>
        </div>

        {/* Middle spacer (photo lives here) */}
        <div className="hidden lg:block" />

        {/* Right: tagline + stats */}
        <div className="reveal reveal-3 md:justify-self-end w-full max-w-xs">
          <div className="flex items-center gap-4 mb-10">
            <span className="w-12 h-12 shrink-0 rounded-full border border-white/20 grid place-items-center text-white">✦</span>
            <p className="text-sm text-neutral-300 leading-snug">
              Turning data and ideas into<br />intelligent digital products.
            </p>
          </div>
          <div className="bg-black/40 backdrop-blur-sm px-5 border-l border-white/10">
            <Stat start={loaded} value="50+" label={<>Projects<br />Completed</>} />
            <Stat start={loaded} value={stats.certifications} label={<>Certifications<br />Earned</>} />
            <Stat start={loaded} value={`0${stats.roles}`} label={<>AI Industry<br />Internship</>} />
          </div>
          <a
            href="#projects"
            className="mt-6 eyebrow text-neutral-400 hover:text-white inline-flex items-center gap-2"
          >
            See my work <ArrowUpRight size={14} className="text-brand" />
          </a>
        </div>
      </div>
    </div>
  </section>
);
