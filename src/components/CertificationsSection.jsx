import React from 'react';
import { ArrowUpRight } from 'lucide-react';

export const CertificationsSection = ({ certifications }) => (
  <section className="py-20 lg:py-24 px-6 lg:px-10 border-t border-white/5 bg-[#080808]">
    <div className="max-w-7xl mx-auto">
      <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10">
        <h2 data-reveal="left" className="section-title whitespace-nowrap">Certifications</h2>
        <span className="hidden sm:block flex-1 h-px bg-white/10" data-reveal="line" />
        <span className="eyebrow text-neutral-500">{certifications.length} earned</span>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
        {certifications.map((cert, i) => (
          <div key={cert.name} data-reveal style={{ '--d': `${(i % 3) * 90}ms` }} className="bg-[#080808] hover:bg-[#0f0f0f] transition-colors p-6 flex items-start gap-4">
            <span className="font-display text-2xl text-brand leading-none w-8 shrink-0">{String(i + 1).padStart(2, '0')}</span>
            <div className="min-w-0">
              <p className="text-sm text-neutral-100 leading-snug">{cert.name}</p>
              <p className="eyebrow text-neutral-500 mt-2">
                {cert.issuer}
                {cert.date && <span className="text-brand"> · {cert.date}</span>}
              </p>
            </div>
          </div>
        ))}
        <a
          href="https://www.linkedin.com/in/nipun-rathnayaka-889714250/details/certifications/"
          target="_blank"
          rel="noopener noreferrer"
          className="group bg-[#080808] hover:bg-brand transition-colors p-6 flex items-center justify-between sm:col-span-2 lg:col-span-1"
        >
          <span className="eyebrow text-neutral-300 group-hover:text-black">View credentials on LinkedIn</span>
          <ArrowUpRight size={18} className="text-brand group-hover:text-black" />
        </a>
      </div>
    </div>
  </section>
);
