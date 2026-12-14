import React from 'react';

export const CertificationsSection = ({ certifications }) => (
  <section className="py-20 lg:py-24 px-6 lg:px-10 border-t border-white/5 bg-[#080808]">
    <div className="max-w-7xl mx-auto">
      <div className="flex items-center gap-6 mb-10">
        <h2 className="section-title whitespace-nowrap">Certifications</h2>
        <span className="flex-1 h-px bg-white/10" />
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/10 border border-white/10">
        {certifications.map((cert, i) => (
          <div key={cert} className="bg-[#080808] hover:bg-[#0f0f0f] transition-colors p-6 flex items-start gap-4">
            <span className="font-display text-2xl text-brand leading-none">{String(i + 1).padStart(2, '0')}</span>
            <span className="text-sm text-neutral-200 leading-relaxed">{cert}</span>
          </div>
        ))}
      </div>
    </div>
  </section>
);
