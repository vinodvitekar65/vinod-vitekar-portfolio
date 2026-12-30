# Vinod Vitekar Portfolio

Premium interactive portfolio for Vinod Vitekar, built as a static React application around a data-pipeline visual system.

## Stack

- React
- Vite
- TypeScript
- Tailwind CSS
- Framer Motion
- React Three Fiber / Drei
- Three.js
- Lucide React

## Folder Structure

- `src/data/` central site, journey, skills, project, architecture, and terminal content
- `src/components/` reusable 3D network, architecture flow, case study, data-flow, and terminal components
- `src/App.tsx` page composition and section-level state
- `src/styles.css` global styles and theme

## Run Locally

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## Configure Personal Links

Edit `src/data/site.ts` to update:

- `email`
- `githubUrl`
- `linkedinUrl`
- `resumeUrl`

## Add a New Project

Edit `src/data/projects.ts` and add a new object to the `projects` array.

The LMS entry has a nullable `progress` field. It intentionally stays `null` until a real completion percentage is available.

## Interactive Features

- `DataWorld` renders the hero as an efficient interactive 3D data network with a WebGL fallback.
- `ArchitectureFlow` renders data-driven node and connection diagrams.
- Project cards open editable case-study dialogs.
- `DataLab` switches between learning and experiment modes.
- `InteractiveTerminal` supports command history, keyboard navigation, `clear`, and small easter eggs.

Project visuals are conceptual previews, not real screenshots. Replace the `preview` render logic in `src/App.tsx` or swap in image assets later.

## Update Current Learning

Edit `currentLearning` in `src/data/site.ts` and the relevant labels in `src/data/skills.ts`.

## Modify the 3D / Data Network

Edit `src/components/DataWorld.tsx` to adjust node count, connections, particle flow, or scroll-driven structure. The scene keeps essential information in HTML so the portfolio remains usable without WebGL.

## Deploy

This is a static frontend and can be deployed to any static host after building.
