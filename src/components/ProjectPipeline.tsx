function Diagram({ labels, vertical }: { labels: string[]; vertical: boolean }) {
  const pitch = vertical ? 42 : 99;
  const start = vertical ? 17 : 47;
  const length = pitch * (labels.length - 1);
  const width = vertical ? 180 : start * 2 + length;
  const height = vertical ? start * 2 + length : 36;

  return (
    <svg className={vertical ? "pipeline-vertical" : "pipeline-horizontal"} viewBox={`0 0 ${width} ${height}`} aria-hidden="true" focusable="false">
      <path className="flow-link" d={vertical ? `M 90 ${start} v ${length}` : `M ${start} 18 h ${length}`} fill="none" />
      {labels.map((label, index) => {
        const offset = start + index * pitch;
        const nodeWidth = vertical ? 164 : 89;
        return (
          <g className="pipeline-node" key={label} transform={vertical ? `translate(90 ${offset})` : `translate(${offset} 18)`}>
            <rect x={-nodeWidth / 2} y="-13" width={nodeWidth} height="26" rx="6" />
            <text textAnchor="middle" dominantBaseline="central">{label}</text>
          </g>
        );
      })}
    </svg>
  );
}

export function ProjectPipeline({ title, steps }: { title: string; steps: ReadonlyArray<{ label: string }> }) {
  const labels = steps.map(({ label }) => label);

  return (
    <div className="project-pipeline" role="img" aria-label={`${title} pipeline: ${labels.join(" then ")}.`}>
      <Diagram labels={labels} vertical={false} />
      <Diagram labels={labels} vertical />
    </div>
  );
}
