import { projects } from './projects';
import { site } from './site';
import { skills } from './skills';
import { experience } from './experience';
import { certifications } from './credentials';

export const terminalCommands = [
  'help',
  'clear',
  'whoami',
  'about',
  'experience',
  'certifications',
  'projects',
  'skills',
  'journey',
  'learning',
  'now',
  'contact',
];

export function terminalResponse(command: string): string {
  switch (command) {
    case 'help':
      return [
        'Available commands:',
        '',
        'whoami          -> who I am',
        'about           -> about my journey',
        'experience      -> professional experience',
        'certifications  -> certifications & credentials',
        'projects        -> view selected projects',
        'skills          -> view my data stack',
        'journey         -> view my transition',
        'learning        -> what I am currently learning',
        'now             -> what I am currently building',
        'contact         -> contact information',
        'clear           -> clear terminal',
        'help            -> show available commands',
      ].join('\n');

    case 'whoami':
      return 'Data Analyst\nAspiring Data Engineer\nBuilder\nProblem Solver';

    case 'about':
      return "My journey started in Mechanical Engineering and moved toward programming, data, and the systems that move it.";

    case 'experience':
      return [
        'PROFESSIONAL EXPERIENCE',
        '',
        ...experience.flatMap((item, index) => [
          `${String(index + 1).padStart(2, '0')}  ${item.role}`,
          `    ${item.company} | ${item.period}`,
          `    ${item.summary}`,
          '',
          ...item.details.map((detail) => `    -> ${detail}`),
          '',
          `    Technologies: ${item.tags.join(' • ')}`,
          '',
        ]),
      ].join('\n');

    case 'certifications':
    case 'certificates':
      return [
        'CERTIFICATIONS',
        '',
        ...certifications.flatMap((certificate, index) => [
          `${String(index + 1).padStart(2, '0')}  ${certificate.title}`,
          `    Issued by: ${certificate.issuer}`,
          '',
        ]),
      ].join('\n');

    case 'projects':
      return projects
        .map((project, index) => `0${index + 1}  ${project.title}`)
        .join('\n');

    case 'skills':
      return skills.flatMap((group) => group.items).join('\n');

    case 'journey':
      return 'Mechanical Engineering\n        |\n        v\nData Analytics\n        |\n        v\nData Engineering';

    case 'learning':
      return 'Currently learning:\n-> PySpark\n-> Distributed Data Processing\n-> Data Engineering';

    case 'now':
      return 'Building:\n-> LMS Portal\n\nLearning:\n-> PySpark\n\nExploring:\n-> Data Engineering';

    case 'contact':
      return `Email: ${site.email}\nGitHub: ${site.githubUrl}\nLinkedIn: ${site.linkedinUrl}`;

    case 'sudo hire vinod':
      return "Permission requested.\nLet's talk first.";

    case 'coffee':
      return 'Status: required for debugging.';

    default:
      return `Command not found: ${command}. Type help to see available commands.`;
  }
}