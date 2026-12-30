import { ReactNode } from 'react';

export function AppShell({ children }: { children: ReactNode }) {
  return <div className="relative overflow-x-hidden">{children}</div>;
}
