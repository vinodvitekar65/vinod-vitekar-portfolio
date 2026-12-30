import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { Project } from '../data/projects';
import { ArchitectureFlow } from './ArchitectureFlow';
import { lmsArchitecture, pipelineArchitecture } from '../data/architecture';

export function CaseStudyModal({ project, onClose }: { project: Project | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!project) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [onClose, project]);

  const flow = project?.preview === 'lms' ? lmsArchitecture : pipelineArchitecture;
  return (
    <AnimatePresence>
      {project ? <motion.div className="case-study-backdrop" role="presentation" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
        <motion.div className="case-study-modal" role="dialog" aria-modal="true" aria-labelledby="case-study-title" tabIndex={-1} onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: .98 }} transition={{ duration: .22 }}>
          <button ref={closeRef} type="button" className="case-study-close" onClick={onClose} aria-label="Close case study"><X /></button>
          <div className="eyebrow">CASE STUDY / {project.category}</div>
          <h2 id="case-study-title" className="display-heading text-4xl sm:text-6xl">{project.title}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">{project.description}</p>
          <div className="case-study-grid">
            {[
              ['Overview', project.description],
              ['Problem', project.problem],
              ['Approach', project.approach],
              ['Result', project.result],
              ['What I learned', project.learning],
            ].map(([label, copy]) => <div key={label} className="case-study-copy"><div className="eyebrow">{label}</div><p>{copy}</p></div>)}
          </div>
          <div className="case-study-bottom"><div><div className="eyebrow">Technology</div><div className="tag-list mt-3">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div></div><div className="case-study-architecture"><div className="eyebrow">Architecture / conceptual</div><ArchitectureFlow flow={flow} compact /></div></div>
        </motion.div>
      </motion.div> : null}
    </AnimatePresence>
  );
}
