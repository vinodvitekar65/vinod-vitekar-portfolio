import { motion, useReducedMotion } from 'framer-motion';

const stages = ['HERO', 'JOURNEY', 'WHAT I DO', 'PROJECTS', 'DATA LAB', 'NOW', 'CONTACT', 'OUTPUT'];

export function DataFlowRail({ progress }: { progress: number }) {
  const reducedMotion = useReducedMotion();
  const activeCount = Math.ceil(progress * stages.length);

  return <aside className="global-flow-rail" aria-label="Portfolio data flow"><div className="global-flow-line"><motion.span className="global-flow-progress" animate={{ height: `${Math.max(8, progress * 100)}%` }} transition={{ duration: reducedMotion ? 0 : .35 }} /></div>{stages.map((stage, index) => <div className={`global-flow-stage ${index < activeCount ? 'is-active' : ''}`} key={stage}><span />{stage}</div>)}</aside>;
}
