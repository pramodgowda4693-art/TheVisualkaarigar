const steps = [
  { title: "Discover", description: "We listen to your story, your ideas and what you want to remember." },
  { title: "Plan", description: "Together, we agree on the direction, setting and scope of your shoot." },
  { title: "Capture", description: "We make space for the real moments, with an eye for light and detail." },
  { title: "Deliver", description: "Your story, thoughtfully edited and delivered as agreed in your brief." },
];
export function ProcessSteps() {
  return <section className="studio-section process-section site-shell" aria-labelledby="process-title">
    <div className="section-heading"><div><p className="studio-kicker">A thoughtful process</p><h2 className="studio-title" id="process-title">Good stories start<br /><em>with a conversation.</em></h2></div><p>Clear at every step.<br />Collaborative from the beginning.</p></div>
    <ol className="process-grid">{steps.map(({title, description}, i) => <li key={title}><span className="process-number">0{i + 1}</span><h3>{title}</h3><p>{description}</p></li>)}</ol>
  </section>;
}

