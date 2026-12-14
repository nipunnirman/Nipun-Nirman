import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProjectCard } from './ProjectCard';

export const ProjectsSection = ({ projects }) => {
  const [showAll, setShowAll] = useState(false);
  const visible = showAll ? projects : projects.slice(0, 6);

  return (
    <section className="py-20 lg:py-24 px-6 lg:px-10 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3 mb-10">
          <h2 data-reveal="left" className="section-title whitespace-nowrap">Selected Projects</h2>
          <span className="hidden sm:block flex-1 h-px bg-white/10" data-reveal="line" />
          {projects.length > 6 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="eyebrow text-neutral-400 hover:text-white flex items-center gap-3 whitespace-nowrap"
            >
              {showAll ? 'Show fewer' : `View all (${projects.length})`}
              <ArrowRight size={18} className={showAll ? 'rotate-180 transition-transform' : 'transition-transform'} />
            </button>
          )}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-12">
          {visible.map((project, idx) => (
            <ProjectCard key={project.title} project={project} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
};
