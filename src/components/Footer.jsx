import React from 'react';

export const Footer = () => (
  <footer className="px-6 lg:px-10 py-8 border-t border-white/5">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-2 justify-between eyebrow text-neutral-500">
      <p>© {new Date().getFullYear()} Nipun Nirman Rathnayaka</p>
      <p>University of Westminster · BSc (Hons) Computer Science</p>
    </div>
  </footer>
);
