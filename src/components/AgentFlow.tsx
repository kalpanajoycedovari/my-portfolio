"use client";

import { useEffect, useRef } from "react";

const nodes = [
  "Slack question",
  "Agent",
  "Hybrid search · dense + BM25",
  "Internal APIs",
  "Grounded answer",
];

const start = 33;
const pitch = 74;
const length = pitch * (nodes.length - 1);

export function AgentFlow() {
  const figure = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const target = figure.current;
    if (!target) return;
    const observer = new IntersectionObserver(([entry]) => {
      target.dataset.playing = String(entry.isIntersecting);
    });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={figure} className="agent-card" role="img" aria-label="A Slack question goes to an agent. The agent uses hybrid search with dense retrieval and BM25, checks internal APIs, and returns a grounded answer.">
      <svg viewBox="0 0 300 362" aria-hidden="true" focusable="false" className="flow-diagram">
        <path className="flow-link" d={`M 150 ${start} v ${length}`} fill="none" />
        <circle className="flow-pulse" cx="150" cy={start} r="4" />
        {nodes.map((node, index) => (
          <g key={node} className="flow-node" transform={`translate(150 ${start + index * pitch})`}>
            <rect x="-126" y="-18" width="252" height="36" rx="9" />
            <text textAnchor="middle" dominantBaseline="central">{node}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}
