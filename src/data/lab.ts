export const labTabs = ['SQL', 'PYTHON', 'PYSPARK', 'DATA FLOW', 'EXPERIMENTS'] as const;
export type LabTab = typeof labTabs[number];

export type LabDefinition = {
  eyebrow: string;
  title: string;
  description: string;
  stages?: string[];
  note: string;
};

export const labDefinitions: Record<LabTab, LabDefinition> = {
  SQL: {
    eyebrow: 'CONCEPTUAL DEMO / SAMPLE DATA',
    title: 'Querying for signal',
    description: 'A small visual workflow for turning a table into a focused result through filtering, grouping, and aggregation.',
    stages: ['TABLE', 'FILTER', 'GROUP', 'AGGREGATE', 'RESULT'],
    note: 'Demo workflow. Not a project result.',
  },
  PYTHON: {
    eyebrow: 'CONCEPTUAL WORKFLOW',
    title: 'Making analysis repeatable',
    description: 'A place for small Python experiments that turn a manual question into a repeatable data workflow.',
    stages: ['LOAD', 'CLEAN', 'TRANSFORM', 'ANALYZE', 'VISUALIZE'],
    note: 'Visual learning model, not a production claim.',
  },
  PYSPARK: {
    eyebrow: 'CURRENT EXPERIMENT',
    title: 'Distributed processing, in progress',
    description: "This is a conceptual representation of what I'm learning, not a claim of a production pipeline, cluster, or benchmark.",
    stages: ['RAW DATA', 'LOAD', 'TRANSFORM', 'FILTER', 'GROUP / AGGREGATE', 'OUTPUT'],
    note: 'Learning experiment. No production metrics claimed.',
  },
  'DATA FLOW': {
    eyebrow: 'SYSTEM MAP / CONCEPTUAL',
    title: 'Following the movement',
    description: 'Tracing how information enters a system, changes shape, gets stored, and becomes ready to serve.',
    stages: ['SOURCE', 'INGEST', 'PROCESS', 'STORE', 'SERVE'],
    note: 'Conceptual data movement map.',
  },
  EXPERIMENTS: {
    eyebrow: 'OPEN WORKBENCH',
    title: 'Questions still being tested',
    description: 'A living shelf for experiments and ideas that are still being explored rather than presented as completed work.',
    note: 'Statuses are intentionally honest and editable.',
  },
};

export const labExperiments = [
  { title: 'PySpark Data Processing', status: 'LEARNING' },
  { title: 'Data Pipeline Concepts', status: 'EXPLORING' },
];
