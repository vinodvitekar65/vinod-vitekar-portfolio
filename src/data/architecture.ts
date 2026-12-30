export type ArchitectureNode = {
  id: string;
  label: string;
  detail?: string;
  technology?: string;
};

export type ArchitectureConnection = {
  from: string;
  to: string;
};

export type ArchitectureFlow = {
  nodes: ArchitectureNode[];
  connections: ArchitectureConnection[];
};

export const lmsArchitecture: ArchitectureFlow = {
  nodes: [
    { id: 'user', label: 'USER', detail: 'Learner and educator touchpoints' },
    { id: 'frontend', label: 'FRONTEND', detail: 'Learning interface', technology: 'React' },
    { id: 'api', label: 'API', detail: 'Application boundary', technology: 'Node.js' },
    { id: 'backend', label: 'BACKEND', detail: 'Domain workflows' },
    { id: 'database', label: 'DATABASE', detail: 'Structured records' },
  ],
  connections: [
    { from: 'user', to: 'frontend' },
    { from: 'frontend', to: 'api' },
    { from: 'api', to: 'backend' },
    { from: 'backend', to: 'database' },
  ],
};

export const pipelineArchitecture: ArchitectureFlow = {
  nodes: [
    { id: 'source', label: 'SOURCE' },
    { id: 'ingestion', label: 'INGESTION' },
    { id: 'processing', label: 'PROCESSING' },
    { id: 'storage', label: 'STORAGE' },
    { id: 'analytics', label: 'ANALYTICS' },
  ],
  connections: [
    { from: 'source', to: 'ingestion' },
    { from: 'ingestion', to: 'processing' },
    { from: 'processing', to: 'storage' },
    { from: 'storage', to: 'analytics' },
  ],
};
