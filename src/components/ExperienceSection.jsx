import React from 'react';
import { MapPin } from 'lucide-react';

export const ExperienceCard = ({ experience, index }) => (
  <article data-reveal className="grid md:grid-cols-[160px_1fr_auto] gap-6 py-10 border-b border-white/10 last:border-0">
    <div className="flex md:flex-col items-center md:items-start gap-5">
      <span className="font-display text-6xl text-brand leading-none">{String(index + 1).padStart(2, '0')}</span>
      {experience.logo && (
        <div className="bg-white rounded-md px-3 py-3 w-40 md:w-[140px] shadow-lg shadow-black/40">
          <img src={experience.logo} alt={`${experience.company} logo`} className="w-full h-auto" />
        </div>
      )}
    </div>

    <div>
      <h3 className="font-display uppercase text-3xl md:text-4xl leading-tight">{experience.role}</h3>
      <p className="mt-2 text-sm text-neutral-300 flex flex-wrap items-center gap-x-4 gap-y-1">
        <span className="font-semibold uppercase tracking-wide">{experience.company}</span>
        {experience.location && (
          <span className="flex items-center gap-1 text-neutral-500">
            <MapPin size={13} className="text-brand" /> {experience.location}
          </span>
        )}
      </p>
      <p className="mt-5 text-neutral-400 leading-relaxed max-w-3xl">{experience.description}</p>
      <ul className="mt-5 space-y-2 max-w-3xl">
        {experience.highlights.map((h, i) => (
          <li key={i} className="text-sm text-neutral-300 leading-relaxed flex gap-3">
            <span className="text-brand">—</span>
            <span>{h}</span>
          </li>
        ))}
      </ul>
      <div className="mt-6 flex flex-wrap gap-2">
        {experience.tech.map((t) => (
          <span key={t} className="chip">{t}</span>
        ))}
      </div>
    </div>

    <span className="eyebrow text-brand md:text-right whitespace-nowrap">{experience.period}</span>
  </article>
);

export const ExperienceSection = ({ experiences }) => (
  <section className="py-20 lg:py-24 px-6 lg:px-10 border-t border-white/5">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-6 mb-4">
        <h2 data-reveal="left" className="section-title whitespace-nowrap">Work Experience</h2>
        <span className="flex-1 h-px bg-white/10" data-reveal="line" />
      </div>
      {experiences.map((exp, idx) => (
        <ExperienceCard key={idx} experience={exp} index={idx} />
      ))}
    </div>
  </section>
);
