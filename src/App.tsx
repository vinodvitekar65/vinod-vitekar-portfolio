import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowDownRight, ArrowRight, Github, Linkedin, Mail, Menu, X } from 'lucide-react';
import { AppShell } from './components/AppShell';
import { ArchitectureFlow } from './components/ArchitectureFlow';
import { CaseStudyModal } from './components/CaseStudyModal';
import { CertificateModal } from './components/CertificateModal';
import { DataFlowLine } from './components/DataFlowLine';
import { DataFlowRail } from './components/DataFlowRail';
import { DataWorld } from './components/DataWorld';
import { InteractiveTerminal } from './components/InteractiveTerminal';
import { lmsArchitecture } from './data/architecture';
import { journey } from './data/journey';
import { certifications, education } from './data/credentials';
import { experience } from './data/experience';
import { labDefinitions, labExperiments, labTabs, type LabTab } from './data/lab';
import { nowItems } from './data/now';
import { projects, type Project } from './data/projects';
import { site } from './data/site';
import { skills } from './data/skills';

const nav = [['work', 'Work'], ['lab', 'Lab'], ['journey', 'Journey'], ['about', 'About'], ['experience', 'Experience'], ['contact', 'Contact']] as const;

function Section({ id, label, title, children, className = '' }: { id: string; label: string; title?: string; children: ReactNode; className?: string }) {
  return <section id={id} className={`section-shell ${className}`}><DataFlowLine label={label} /><div className="section-inner"><div className="eyebrow section-label"><span>{label}</span><span className="section-rule" /></div>{title ? <h2 className="display-heading section-title">{title}</h2> : null}{title ? <div className="mt-10">{children}</div> : children}</div></section>;
}

function SystemPanel() {
  return <div className="system-panel"><div className="system-heading"><span className="status-dot" /> SYSTEM <span className="ml-auto text-cyan-300">ONLINE</span></div><div className="system-grid"><div><span className="system-key">CURRENT FOCUS</span><strong>DATA ENGINEERING</strong></div><div><span className="system-key">CURRENTLY LEARNING</span><strong>PYSPARK</strong></div><div><span className="system-key">BUILD</span><strong>LMS PORTAL</strong></div></div></div>;
}

function ProjectVisual({ project }: { project: Project }) {
  if (project.preview === 'goldledger') return <div className="project-visual goldledger-visual"><span className="visual-label diary">MANUAL DIARY</span><span className="visual-label ledger">GOLDLEDGER</span><span className="visual-arrow">DIGITIZATION <ArrowRight /></span><span className="visual-spark spark-one" /><span className="visual-spark spark-two" /></div>;
  if (project.preview === 'lms') return <div className="project-visual lms-visual"><div className="lms-lines"><span /><span /><span /></div><ArchitectureFlow flow={lmsArchitecture} compact /></div>;
  return <div className="project-visual analytics-visual"><div className="chart-bars">{[35, 58, 45, 76, 63, 90, 70].map((height, index) => <span key={index} style={{ height: `${height}%` }} />)}</div><div className="chart-line" /><span className="visual-label chart-label">RAW DATA / KPI OUTPUT</span><div className="project-flow-strip"><span>RAW</span><i>→</i><span>CLEAN</span><i>→</i><span>INSIGHT</span></div></div>;
}

function WorkCard({ project, index, onOpen }: { project: Project; index: number; onOpen: (project: Project) => void }) {
  return <motion.article className={`work-card ${project.preview === 'goldledger' ? 'work-card-featured' : ''}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: index * 0.08 }}><div className="work-number">0{index + 1}</div><ProjectVisual project={project} /><div className="work-content"><div className="eyebrow"><span>{project.category}</span><span className="work-status">{project.status}</span></div><h3 className="display-heading work-title">{project.title}</h3><p className="work-description">{project.description}</p><div className="work-facts"><div><span className="eyebrow">Problem</span><p>{project.problem}</p></div><div><span className="eyebrow">Approach</span><p>{project.approach}</p></div></div><div className="tag-list">{project.technologies.map((technology) => <span className="tag" key={technology}>{technology}</span>)}</div><button type="button" className="text-link mt-7" onClick={() => onOpen(project)}>View Case Study <ArrowRight /></button></div></motion.article>;
}

function JourneySection() {
  return <Section id="journey" label="01 / JOURNEY" title="My Journey"><div className="journey-layout"><div className="journey-pipeline">{journey.map((item, index) => <motion.div key={item.title} className="journey-node" initial={{ opacity: 0, x: index % 2 ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }}><div className="journey-marker"><span>0{index + 1}</span></div><div><div className="eyebrow text-cyan-300">{index === 0 ? 'ORIGIN' : index === 1 ? 'TRANSFORMATION' : 'DIRECTION'}</div><h3 className="display-heading journey-title">{item.title}</h3><p>{item.description}</p></div></motion.div>)}</div><aside className="journey-system-map" aria-label="Career transition map"><div className="eyebrow">TRANSITION MAP / LIVE</div><div className="journey-map-path"><span className="journey-map-node is-origin">ENGINEERING<br />MINDSET</span><i /><span className="journey-map-node">ANALYTICS<br />WORKFLOW</span><i /><span className="journey-map-node is-target">DATA<br />SYSTEMS</span></div><p>Structured problem solving moves from understanding a question to building the systems behind an answer.</p></aside></div></Section>;
}

function CapabilityCard({ index, title, description, items }: { index: string; title: string; description: string; items: string[] }) {
  return <motion.div className="capability-card" whileHover={{ y: -5 }}><div className="capability-top"><span className="eyebrow text-cyan-300">{index}</span><ArrowDownRight className="h-5 w-5 text-slate-500" /></div><h3 className="display-heading text-3xl">{title}</h3><p className="mt-4 max-w-xs">{description}</p><div className="capability-visual">{items.map((item, itemIndex) => <span key={item} style={{ '--delay': `${itemIndex * 0.2}s` } as CSSProperties}>{item}</span>)}</div></motion.div>;
}

function LabVisual({ tab }: { tab: LabTab }) {
  const definition = labDefinitions[tab];
  if (tab === 'EXPERIMENTS') return <div className="lab-experiments">{labExperiments.map((experiment) => <div className="lab-experiment" key={experiment.title}><strong>{experiment.title}</strong><span>{experiment.status}</span></div>)}</div>;
  if (tab === 'SQL') return <div className="lab-demo-chart" aria-label="Conceptual demo data chart">{[42, 70, 54, 86, 63, 78].map((height, index) => <span key={index} style={{ '--h': `${height}%` } as CSSProperties} />)}</div>;
  if (tab === 'PYTHON') return <div className="lab-code-panel">{`data = load_source()\nclean = data.dropna()\ntransformed = clean.assign(...)\ninsights = analyze(transformed)\nvisualize(insights)`}</div>;
  return <div className="lab-visual">{definition.stages?.map((stage, index) => <motion.div className={`lab-visual-stage ${tab === 'PYSPARK' && index === 2 ? 'is-highlighted' : ''}`} key={stage} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: index * .07 }}><span>0{index + 1}</span><strong>{stage}</strong></motion.div>)}</div>;
}

function DataLab({ activeTab, onTabChange }: { activeTab: LabTab; onTabChange: (tab: LabTab) => void }) {
  const definition = labDefinitions[activeTab];
  return <Section id="lab" label="03 / DATA LAB" title="Data Lab"><div className="lab-shell"><div className="lab-tabs" role="tablist" aria-label="Data Lab experiments">{labTabs.map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} className={activeTab === tab ? 'is-active' : ''} key={tab} onClick={() => onTabChange(tab)}>{tab}</button>)}</div><div className="lab-content"><div><div className="eyebrow">{definition.eyebrow}</div><h3 className="display-heading mt-4 text-3xl sm:text-5xl">{definition.title}</h3><p className="mt-5 max-w-xl text-lg leading-8 text-slate-300">{definition.description}</p><div className="lab-metrics"><span><b>01</b> INPUT</span><span><b>{definition.stages?.length ?? 2}</b> STAGES</span><span><b>LIVE</b> STATUS</span></div><p className="lab-note">{definition.note}</p></div><LabVisual tab={activeTab} /></div></div></Section>;
}

function NowSection() {
  return <Section id="now" label="04 / NOW" title="Now"><div className="now-grid">{nowItems.map((item, index) => <motion.div className="now-card" key={item.label} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.06 }}><span className="eyebrow text-cyan-300">{item.label}</span><strong>{item.value}</strong><p>{item.detail}</p></motion.div>)}</div></Section>;
}

function ExperienceSection() {
  return <Section id="experience" label="07 / EXPERIENCE" title="Experience"><div className="experience-list">{experience.map((item, index) => <motion.article className={`experience-card experience-card-${item.tone}`} key={item.role} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-80px' }} transition={{ delay: index * .1 }}><div className="experience-index"><span>0{index + 1}</span><i /></div><div className="experience-main"><div className="eyebrow"><span>{item.period}</span><span className="experience-company">{item.company}</span></div><h3 className="display-heading experience-title">{item.role}</h3><p className="experience-summary">{item.summary}</p><ul className="experience-details">{item.details.map((detail) => <li key={detail}>{detail}</li>)}</ul><div className="tag-list experience-tags">{item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}</div></div><div className="experience-signal"><span className="eyebrow">{index === 0 ? 'DATA SYSTEMS' : 'KNOWLEDGE SYSTEMS'}</span><strong>{index === 0 ? 'PIPELINE / 06 STAGES' : 'COHORT / CURRICULUM'}</strong><p>{index === 0 ? 'From collection to reporting.' : 'From fundamentals to practice.'}</p></div></motion.article>)}</div></Section>;
}

function CredentialsSection({ onCertificate }: { onCertificate: (certificate: typeof certifications[number]) => void }) {
  return <Section id="credentials" label="08 / CREDENTIALS" title="Proof of direction"><div className="credentials-grid"><div className="credentials-panel"><div className="eyebrow">CERTIFICATIONS</div><div className="certification-list">{certifications.map((certification, index) => <div className="certification-card" key={certification.title}><span>0{index + 1}</span><div><h3>{certification.title}</h3><p>{certification.issuer}</p><div className="certification-actions"><button type="button" onClick={() => onCertificate(certification)}>View image <ArrowRight /></button></div></div></div>)}</div></div><div className="credentials-panel education-card"><div className="eyebrow">EDUCATION</div><span className="credential-kicker">CURRENT FOUNDATION</span><h3 className="display-heading">{education.degree}</h3><p>{education.institution}</p><strong>{education.status}</strong></div></div></Section>;
}

function CommandCenter({ onProject, onLab }: { onProject: (project: Project) => void; onLab: (tab: LabTab) => void }) {
  return <section className="command-section"><div className="section-inner"><div className="eyebrow"><span>05 / COMMAND CENTER</span><span className="section-rule" /></div><div className="command-header"><div><h2 className="display-heading section-title">Command Center</h2><p className="mt-5 max-w-xl text-lg text-slate-300">A compact view of the direction, systems, and projects currently moving through the pipeline.</p></div><span className="command-signal"><i /> SIGNAL / STABLE</span></div><div className="command-grid"><div className="command-block"><span className="eyebrow">JOURNEY</span><strong>Analytics <ArrowRight /> Engineering</strong><div className="command-track"><span /></div></div><div className="command-block"><span className="eyebrow">CURRENT</span><button type="button" className="command-button" onClick={() => onLab('PYSPARK')}>PySpark <ArrowRight /></button><button type="button" className="command-button" onClick={() => onProject(projects[2])}>LMS Portal <ArrowRight /></button></div><div className="command-block"><span className="eyebrow">PROJECTS</span>{projects.map((project) => <button type="button" className="command-item command-button" key={project.title} onClick={() => onProject(project)}><i />{project.title}</button>)}</div><div className="command-block"><span className="eyebrow">DATA STACK</span><div className="tag-list"><button type="button" className="tag command-tag" onClick={() => onLab('PYTHON')}>Python</button><button type="button" className="tag command-tag" onClick={() => onLab('SQL')}>SQL</button><button type="button" className="tag command-tag" onClick={() => onLab('PYSPARK')}>PySpark</button></div></div></div></div></section>;
}

export default function App() {
  const reducedMotion = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('work');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [selectedCertificate, setSelectedCertificate] = useState<typeof certifications[number] | null>(null);
  const [formMessage, setFormMessage] = useState('');
  const [activeLabTab, setActiveLabTab] = useState<LabTab>('PYSPARK');
  const ids = useMemo(() => ['work', 'lab', 'journey', 'about', 'experience', 'contact'], []);

  useEffect(() => {
    const onScroll = () => setScrollProgress(Math.min(1, window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight)));
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => entry.isIntersecting && setActive(entry.target.id)), { rootMargin: '-25% 0px -55% 0px' });
    ids.forEach((id) => { const element = document.getElementById(id); if (element) observer.observe(element); });
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => { observer.disconnect(); window.removeEventListener('scroll', onScroll); };
  }, [ids]);

  function selectLab(tab: LabTab) {
    setActiveLabTab(tab);
    document.getElementById('lab')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  }

  return <AppShell><div className="site-backdrop" aria-hidden="true"><div className="grid-bg absolute inset-0 opacity-50" /><div className="backdrop-glow" /></div><DataFlowRail progress={scrollProgress} /><header className="site-header"><div className="header-inner"><a className="brand" href="#hero" aria-label="Vinod Vitekar home">VINOD<span>.</span></a><nav className="desktop-nav" aria-label="Primary navigation">{nav.map(([id, label]) => <a className={active === id ? 'is-active' : ''} key={id} href={`#${id}`}>{label}</a>)}</nav><button type="button" className="menu-toggle" onClick={() => setOpen((value) => !value)} aria-expanded={open} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}>{open ? <X /> : <Menu />}</button></div></header><AnimatePresence>{open ? <motion.nav className="mobile-nav" initial={{ opacity: 0, y: -12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} aria-label="Mobile navigation">{nav.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}</motion.nav> : null}</AnimatePresence><main><section id="hero" className="hero-section"><div className="hero-inner"><div className="hero-copy"><div className="eyebrow hero-eyebrow"><span className="status-dot" /> SYSTEM ONLINE / 2026</div><h1 className="display-heading hero-title">{site.name}<span>DATA ANALYST <em>→</em> DATA ENGINEER</span></h1><p className="hero-lede">{site.headline}</p><div className="hero-actions"><a className="button button-primary" href="#work">Explore My Work <ArrowRight /></a><a className="button button-ghost" href={site.resumeUrl}>View Resume</a></div><div className="hero-meta"><span>MECHANICAL ENGINEERING</span><ArrowRight /><span>DATA ANALYTICS</span><ArrowRight /><span>DATA ENGINEERING</span></div></div><div className="hero-visual-wrap"><div className="hero-visual-label"><span>LIVE NETWORK / 001</span><span>SCROLL TO STRUCTURE</span></div><div className="hero-visual"><DataWorld progress={scrollProgress} reducedMotion={Boolean(reducedMotion)} /></div><SystemPanel /></div></div><div className="hero-scroll"><span>SCROLL TO EXPLORE</span><ArrowDownRight /></div></section><JourneySection /><Section id="work" label="02 / SELECTED WORK" title="Selected Work"><div className="work-list">{projects.map((project, index) => <WorkCard project={project} index={index} key={project.title} onOpen={setSelectedProject} />)}</div></Section><Section id="capabilities" label="WHAT I DO" title="From signal to system"><div className="capability-grid"><CapabilityCard index="01 / ANALYZE" title="Analyze" description="Turning raw data into meaningful insights." items={['SQL', 'PYTHON', 'DASHBOARDS', 'VISUALIZATION']} /><CapabilityCard index="02 / BUILD" title="Build" description="Creating practical digital solutions for real-world problems." items={['GOLDLEDGER', 'LMS PORTAL', 'APPLICATIONS', 'PRODUCT THINKING']} /><CapabilityCard index="03 / ENGINEER" title="Engineer" description="Learning to process data at scale and build reliable data systems." items={['PYSPARK', 'ETL', 'PIPELINES', 'DISTRIBUTED']} /></div></Section><DataLab activeTab={activeLabTab} onTabChange={setActiveLabTab} /><NowSection /><CommandCenter onProject={setSelectedProject} onLab={selectLab} /><Section id="about" label="06 / ABOUT" title="The person behind the pipeline"><div className="about-grid"><p className="about-lede">I am an aspiring Data Analyst / Data Engineer with hands-on experience in big data and analytics pipelines using Hadoop and PySpark, alongside Power BI dashboarding. I work across the data stack, from large-scale processing and ETL to business-facing dashboards.</p><div className="about-aside"><span className="eyebrow">CURRENT DIRECTION</span><strong>Data Engineering</strong><span className="eyebrow">CORE TOOLKIT</span><strong>Python · SQL · PySpark · Power BI · Tableau</strong></div></div></Section><ExperienceSection /><CredentialsSection onCertificate={setSelectedCertificate} /><Section id="contact" label="09 / CONTACT" title="Let's build something"><div className="contact-grid"><div><p className="contact-lede">Have an idea, project, opportunity, or just want to talk about data and technology?</p><div className="contact-links"><a href={`mailto:${site.email}`}><Mail />{site.email}</a><a href={site.githubUrl}><Github />{site.githubUrl}</a><a href={site.linkedinUrl}><Linkedin />{site.linkedinUrl}</a></div></div><form className="contact-form" onSubmit={(event) => { event.preventDefault(); setFormMessage('Contact endpoint not configured yet. Please use the email link directly.'); }}><div className="form-row"><input required aria-label="Your name" placeholder="Your name" /><input required type="email" aria-label="Your email" placeholder="Your email" /></div><textarea required aria-label="Your message" placeholder="Tell me about your idea..." /><button className="button button-primary" type="submit">Send Message <ArrowRight /></button>{formMessage ? <p className="form-message" role="status">{formMessage}</p> : null}</form></div></Section><section className="stack-terminal-section"><div className="section-inner"><div className="stack-terminal-grid"><div className="stack-panel"><div className="eyebrow">DATA STACK / NO FAKE PERCENTAGES</div>{skills.map((group) => <div className="stack-group" key={group.group}><span>{group.group}</span><div className="tag-list">{group.items.map((item) => <span className="tag" key={item}>{item}</span>)}</div></div>)}</div><InteractiveTerminal onProject={setSelectedProject} /></div></div></section></main><footer className="site-footer"><div className="footer-flow" aria-hidden="true" /><div className="section-inner footer-inner"><div><div className="eyebrow">OUTPUT</div><div className="display-heading footer-name">{site.name}</div><p>{site.identity}</p></div><div className="footer-links"><a href={site.githubUrl}>GitHub</a><a href={site.linkedinUrl}>LinkedIn</a><a href={`mailto:${site.email}`}>Email</a></div></div></footer><CaseStudyModal project={selectedProject} onClose={() => setSelectedProject(null)} /><CertificateModal certificate={selectedCertificate} onClose={() => setSelectedCertificate(null)} /></AppShell>;
}
