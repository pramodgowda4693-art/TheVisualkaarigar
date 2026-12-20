const steps = [
  { title: "Discover", description: "Share the occasion, preferred date and location, and what the coverage needs to achieve." },
  { title: "Plan", description: "Together, we agree on the creative direction, coverage and deliverables." },
  { title: "Capture", description: "We work to the agreed coverage and adapt to what happens on the day." },
  { title: "Refine", description: "We select and edit photographs or cut film around the agreed brief." },
  { title: "Deliver", description: "Receive the files and formats agreed for the project." },
];
export function ProcessSteps() {
  return <section className="studio-section process-section site-shell" aria-labelledby="process-title">
    <div className="section-heading"><div><p className="studio-kicker">How We Work</p><h2 className="studio-title" id="process-title">From conversation <em>to creation.</em></h2></div></div>
    <div data-reference-method><svg aria-hidden="true" focusable="false"><path pathLength="1" /><circle r="4" /></svg>
      <ol className="process-grid" role="list">{steps.map(({title, description}, i) => <li key={title}><span aria-hidden="true" className="process-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
    </div>
  </section>;
}

