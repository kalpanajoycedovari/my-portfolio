"use client";

import { useEffect, useRef } from "react";

const nodes = [
  ["Slack", "question"],
  ["Agent"],
  ["Hybrid search", "dense + BM25"],
  ["Internal APIs"],
  ["Grounded", "answer"],
];

function FlowDiagram({ vertical }: { vertical: boolean }) {
  const length = vertical ? 264 : 428;
  const pitch = length / (nodes.length - 1);
  const start = vertical ? 33 : 58;

  return (
    <svg
      viewBox={vertical ? "0 0 252 330" : "0 0 544 100"}
      aria-hidden="true"
      focusable="false"
      className={vertical ? "flow-diagram flow-vertical" : "flow-diagram flow-horizontal"}
    >
      <path
        className="flow-link"
        d={vertical ? `M 126 ${start} v ${length}` : `M ${start} 50 h ${length}`}
        fill="none"
      />
      <circle className="flow-pulse" cx={vertical ? 126 : start} cy={vertical ? start : 50} r="3.5" />
      {nodes.map((node, index) => (
        <g
          key={node[0]}
          className="flow-node"
          transform={vertical ? `translate(126 ${start + index * pitch})` : `translate(${start + index * pitch} 50)`}
        >
          <rect x={vertical ? -97 : -48} y="-23" width={vertical ? 194 : 96} height="46" rx="9" />
          {node.map((label, line) => (
            <text key={label} textAnchor="middle" y={node.length === 1 ? 4 : line * 13 - 3}>
              {label}
            </text>
          ))}
        </g>
      ))}
    </svg>
  );
}

export function AgentFlow({ staffCount }: { staffCount: string }) {
  const figure = useRef<HTMLElement>(null);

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
    <figure ref={figure} className="agent-card">
      <div role="img" aria-label="A Slack question goes to an agent. The agent uses hybrid search with dense retrieval and BM25, checks internal APIs, and returns a grounded answer.">
        <FlowDiagram vertical={false} />
        <FlowDiagram vertical />
      </div>
      <figcaption className="font-mono">slack agent · used daily by {staffCount} staff</figcaption>
    </figure>
  );
}
