import React from 'react';
import { Search, Database, BrainCircuit, Code2, Rocket } from 'lucide-react';

const process = [
  { Icon: Search, title: 'Discover', text: 'Understanding the problem, the users and the data available.' },
  { Icon: Database, title: 'Prepare', text: 'Collecting, cleaning and engineering features from the data.' },
  { Icon: BrainCircuit, title: 'Model', text: 'Training, evaluating and explaining ML and LLM pipelines.' },
  { Icon: Code2, title: 'Build', text: 'Wrapping models in fast APIs and clean, responsive interfaces.' },
  { Icon: Rocket, title: 'Deploy', text: 'Shipping with Docker on Google Cloud (GCP) and AWS, then monitoring and improving.' },
];

export const SkillsSection = ({ skills }) => {
  const allSkills = [
    ...skills.programming,
    ...skills.ml,
    ...skills.frameworks,
    ...(skills.cloud || []),
    ...skills.tools,
    ...skills.databases,
  ];

  return (
    <section className="border-t border-white/5 bg-[#080808]">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-[1.05fr_1fr_0.8fr]">
        {/* Education & skills */}
        <div className="px-6 lg:px-10 py-16 lg:border-r border-white/5">
          <h2 data-reveal="left" className="section-title mb-8">Education &amp; Skills</h2>

          <p className="eyebrow text-brand font-semibold mb-4">Education</p>
          <div className="pb-6 mb-6 border-b border-white/10">
            <p className="text-sm font-semibold text-white">BSc (Hons) Computer Science</p>
            <p className="text-sm text-neutral-500 mt-0.5">University of Westminster</p>
          </div>
          <p className="text-sm text-neutral-400 leading-relaxed mb-8">
            Specialising in AI, Machine Learning and Full-Stack Engineering, with hands-on experience building
            production-ready AI systems across healthcare, space data and sports analytics.
          </p>

          <p className="eyebrow text-brand font-semibold mb-4">Skills</p>
          <div className="flex flex-wrap gap-2">
            {allSkills.map((s, i) => (
              <span key={s} data-reveal="zoom" style={{ '--d': `${i * 25}ms` }} className="chip">{s}</span>
            ))}
          </div>
        </div>

        {/* Work process */}
        <div className="px-6 lg:px-10 py-16 lg:border-r border-white/5">
          <h2 data-reveal="left" className="section-title mb-8">Work Process</h2>
          <ol className="relative">
            <span className="absolute left-[4.1rem] top-5 bottom-5 w-px bg-brand/40" aria-hidden="true" />
            {process.map(({ Icon, title, text }, i) => (
              <li key={title} data-reveal style={{ '--d': `${i * 120}ms` }} className="relative flex items-start gap-4 pb-7 last:pb-0">
                <span className="font-display text-brand text-xl w-7 pt-2.5">0{i + 1}</span>
                <span className="relative z-10 w-10 h-10 shrink-0 rounded-full border border-brand/70 bg-[#080808] grid place-items-center">
                  <Icon size={17} className="text-neutral-200" />
                </span>
                <div className="pt-0.5">
                  <p className="text-brand text-sm font-semibold uppercase tracking-wide">{title}</p>
                  <p className="text-sm text-neutral-400 leading-relaxed mt-0.5">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        {/* Quote panel */}
        <div data-reveal="zoom" className="relative overflow-hidden bg-gradient-to-br from-[#1f9fc4] via-[#136c87] to-[#06303d] px-8 lg:px-10 py-16 flex flex-col">
          <span className="font-display text-7xl text-white/90 leading-none">“</span>
          <p className="mt-4 text-2xl leading-snug text-white font-light">
            Good AI is not just how accurate it is, but how well it works for real people.
          </p>
          <p className="font-script text-5xl text-white/90 mt-6">Nipun</p>
          <div className="mt-auto pt-12">
            <p className="eyebrow text-white/80 leading-relaxed">
              Let's build something<br />intelligent together.
            </p>
            <span className="text-white text-lg mt-3 block">✦</span>
          </div>
        </div>
      </div>
    </section>
  );
};
