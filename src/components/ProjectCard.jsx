import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';

const categoryOf = (tech) => {
  const t = tech.join(' ').toLowerCase();
  if (t.includes('langgraph') || t.includes('chromadb') || t.includes('pinecone')) return 'AI / RAG System';
  if (t.includes('tensorflow') || t.includes('keras')) return 'Deep Learning App';
  if (t.includes('xgboost') || t.includes('scikit-learn')) return 'Machine Learning';
  if (t.includes('spring boot')) return 'SaaS Platform';
  return 'Full-Stack Web App';
};

export const ProjectCard = ({ project, index }) => {
  const num = String(index + 1).padStart(2, '0');
  const Wrapper = project.link ? 'a' : 'div';
  const wrapperProps = project.link
    ? { href: project.link, target: '_blank', rel: 'noopener noreferrer' }
    : {};

  return (
    <Wrapper {...wrapperProps} data-reveal style={{ '--d': `${(index % 3) * 110}ms` }} className="group block min-w-0">
      {/* Cover */}
      <div className="cover relative aspect-[16/10] overflow-hidden border border-white/10 group-hover:border-brand/60 transition-colors">
        <span className="cover-num absolute -right-2 -bottom-4 text-[9rem] select-none">{num}</span>
        <div className="absolute inset-0 p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="eyebrow text-neutral-400">{categoryOf(project.tech)}</span>
            {project.link && (
              <span className="eyebrow text-brand flex items-center gap-1">
                {project.link.includes('github.com') ? 'Code' : 'Live'} <ArrowUpRight size={12} />
              </span>
            )}
          </div>
          <div>
            <h3 className="font-display uppercase text-2xl md:text-[1.7rem] leading-[1.02] max-w-[85%]">
              {project.title}
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {project.tech.slice(0, 4).map((t) => (
                <span key={t} className="text-[10px] uppercase tracking-wider text-neutral-300 bg-white/5 px-2 py-0.5">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
        {/* Hover detail */}
        <div className="absolute inset-0 bg-black/92 p-5 flex flex-col justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <p className="text-sm text-neutral-300 leading-relaxed mb-3">{project.description}</p>
          <ul className="space-y-1.5">
            {project.highlights.slice(0, 3).map((h, i) => (
              <li key={i} className="text-xs text-neutral-400 leading-relaxed flex gap-2">
                <span className="text-brand">—</span>
                <span>{h}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Caption row: 01  TITLE / category  → */}
      <div className="mt-4 flex items-start gap-4">
        <span className="font-display text-3xl text-brand leading-none">{num}</span>
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold uppercase tracking-wide truncate">{project.title.split(/[—–:]/)[0].trim()}</p>
          <p className="eyebrow text-neutral-500 mt-1">{categoryOf(project.tech)}</p>
        </div>
        <ArrowRight
          size={20}
          className="text-neutral-400 group-hover:text-brand group-hover:translate-x-1 transition-all mt-1"
        />
      </div>
    </Wrapper>
  );
};
