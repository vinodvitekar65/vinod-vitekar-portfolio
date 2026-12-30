import { motion, useReducedMotion } from 'framer-motion';

export function DataFlowLine({ label = 'DATA FLOW' }: { label?: string }) {
  const reducedMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-y-0 left-4 hidden w-8 lg:block" aria-hidden="true">
      <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-cyan-300/0 via-cyan-300/30 to-cyan-300/0" />
      <motion.div
        className="absolute left-1/2 top-8 h-20 w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-cyan-200 to-transparent"
        animate={reducedMotion ? undefined : { y: ['0%', '380%'], opacity: [0, 1, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'linear' }}
      />
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -rotate-90 whitespace-nowrap text-[9px] uppercase tracking-[0.4em] text-cyan-300/50">
        {label}
      </span>
    </div>
  );
}
