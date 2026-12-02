const steps = [
  { title: "Enquire", description: "Tell us about your requirements, preferred date and location." },
  { title: "Plan", description: "Together, we agree on the creative direction, coverage and deliverables." },
  { title: "Capture", description: "Our team brings your vision to life through photography and film." },
  { title: "Deliver", description: "Receive your thoughtfully edited photographs and films as agreed in your project brief." },
];
export function ProcessSteps() {
  return <section className="studio-section process-section site-shell" aria-labelledby="process-title">
    <div className="section-heading"><div><p className="studio-kicker">How We Work</p><h2 className="studio-title" id="process-title">From conversation <em>to creation.</em></h2></div></div>
    <ol className="process-grid" role="list">{steps.map(({title, description}, i) => <li key={title}><span aria-hidden="true" className="process-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
  </section>;
}

