import { useState } from 'react';
import type { ArchitectureFlow } from '../data/architecture';

export function ArchitectureFlow({ flow, compact = false }: { flow: ArchitectureFlow; compact?: boolean }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className={`architecture-flow ${compact ? 'architecture-flow-compact' : ''}`}>
      {flow.nodes.map((node, index) => {
        const isActive = active === node.id;
        const hasIncoming = flow.connections.some((connection) => connection.to === node.id && active === connection.from);
        const hasOutgoing = flow.connections.some((connection) => connection.from === node.id && active === connection.to);
        return (
          <div className="architecture-step" key={node.id}>
            <button type="button" className={`architecture-node ${isActive ? 'is-active' : ''} ${hasIncoming || hasOutgoing ? 'is-connected' : ''}`} onMouseEnter={() => setActive(node.id)} onMouseLeave={() => setActive(null)} onFocus={() => setActive(node.id)} onBlur={() => setActive(null)} aria-label={`${node.label}${node.technology ? `, ${node.technology}` : ''}`}>
              <span className="architecture-index">0{index + 1}</span>
              <span className="architecture-label">{node.label}</span>
              {node.technology ? <span className="architecture-tech">{node.technology}</span> : null}
              {node.detail ? <span className="architecture-detail">{node.detail}</span> : null}
            </button>
            {index < flow.nodes.length - 1 ? <div className={`architecture-connector ${active === flow.nodes[index + 1].id || active === node.id ? 'is-active' : ''}`}><span /></div> : null}
          </div>
        );
      })}
    </div>
  );
}
