export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
  details: string[];
  tags: string[];
  tone: 'cyan' | 'amber';
};

export const experience: ExperienceItem[] = [
  {
    role: 'Data Engineering Intern',
    company: 'PST IT Solutions',
    period: '2026',
    summary: 'Practical exposure to big data engineering and large-scale data preparation.',
    details: [
      'Built and documented an end-to-end big data pipeline using PySpark and Hadoop.',
      'Worked across six stages covering collection, cleaning, transformation, and reporting.',
      'Authored technical documentation explaining pipeline architecture, implementation decisions, and analytical conclusions.',
    ],
    tags: ['Python', 'SQL', 'PySpark', 'Hadoop', 'Big Data', 'ETL', 'Data Pipelines'],
    tone: 'cyan',
  },
  {
    role: 'Technical Trainer (Part-Time) & Curriculum Design Support',
    company: 'QuadSync Tech Solutions',
    period: '2026',
    summary: 'Teaching Python fundamentals while helping shape hands-on web development learning paths.',
    details: [
      'Taught Python syntax, data structures, programming fundamentals, and basic scripting to internship cohorts.',
      'Helped expand a web development internship syllabus from four weeks to twelve weeks.',
      'Contributed to a 60-day curriculum covering HTML, CSS, Tailwind CSS, JavaScript, React, and the MERN stack.',
    ],
    tags: ['Python', 'React', 'MERN Stack', 'Curriculum Design', 'Technical Training'],
    tone: 'amber',
  },
];
