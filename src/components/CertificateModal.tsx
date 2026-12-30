import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export function CertificateModal({ certificate, onClose }: { certificate: { title: string; issuer: string; image: string } | null; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!certificate) return;
    closeRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => event.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [certificate, onClose]);

  return <AnimatePresence>{certificate ? <motion.div className="case-study-backdrop" role="presentation" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="certificate-modal" role="dialog" aria-modal="true" aria-labelledby="certificate-title" onClick={(event) => event.stopPropagation()} initial={{ opacity: 0, y: 20, scale: .98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 14, scale: .98 }} transition={{ duration: .22 }}><button ref={closeRef} type="button" className="case-study-close" onClick={onClose} aria-label="Close certificate"><X /></button><div className="eyebrow">CERTIFICATE / {certificate.issuer}</div><h2 id="certificate-title" className="display-heading certificate-modal-title">{certificate.title}</h2><img className="certificate-image" src={`${import.meta.env.BASE_URL}${certificate.image}`} alt={`${certificate.title} certificate`} /></motion.div></motion.div> : null}</AnimatePresence>;
}
