export type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
  problem: string;
  approach: string;
  result: string;
  learning: string;
  technologies: string[];
  preview: 'analytics' | 'goldledger' | 'lms';
  progress?: number | null;
};

export const projects: Project[] = [
  {
    title: 'HR Analytics Dashboard',
    category: 'Data Analytics',
    status: 'Completed',
    description: 'An interactive Tableau dashboard analyzing HR workforce data across approximately 1,000+ employee records.',
    problem: 'HR data across multiple tables made attrition, headcount, and department-level trends difficult to explore quickly.',
    approach: 'I used SQL to extract, clean, and join the data, then built interactive filtering and drill-down views in Tableau.',
    result: 'Stakeholders can explore HR insights without direct SQL access, with less manual data preparation.',
    learning: 'This project reinforced how reliable joins and thoughtful dashboard flows turn operational data into decisions.',
    technologies: ['Tableau', 'SQL', 'Data Analysis', 'Data Visualization', 'HR Analytics', 'Dashboard'],
    preview: 'analytics',
  },
  {
    title: 'GoldLedger',
    category: 'Product / Desktop Application',
    status: 'Completed',
    description: 'A digital application for local goldsmiths to replace manual diary-based record keeping.',
    problem: 'Local goldsmiths may rely heavily on manual diaries for customer, order, payment, and deadline tracking.',
    approach: 'I identified a workflow problem and designed a centralized digital record system around it.',
    result: 'The concept organizes customers, orders, payments, records, deadlines, and business details in one place.',
    learning: 'The project reflects product thinking applied to a real operational problem.',
    technologies: ['Electron', 'JavaScript', 'Desktop UI'],
    preview: 'goldledger',
  },
  {
    title: 'LMS Portal',
    category: 'Full-Stack Application / Current Build',
    status: 'Currently Building',
    description: 'A learning management platform designed to manage students, courses, assignments, learning activities, and related workflows.',
    problem: 'Learning workflows need a structured system that connects users, course content, and progress.',
    approach: 'The app is being designed as a layered system spanning frontend, API, backend, and database.',
    result: 'It is currently being built and documented as an evolving product.',
    learning: 'This build is helping shape practical understanding of application architecture and implementation flow.',
    technologies: ['React', 'Node.js', 'API Design', 'Database'],
    preview: 'lms',
    progress: null,
  },
];
