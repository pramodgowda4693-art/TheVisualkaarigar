import Link from "next/link";
export function ServiceExplorer() {
  return <section className="studio-section site-shell services-editorial" id="home-services"><div><p className="studio-kicker">Space for every story</p><h2 className="studio-title">Different worlds.<br /><em>The same care.</em></h2><p>From the personal to the professional, we find the details that make your story feel like you.</p><Link className="studio-text-link" href="/services">Discover our services</Link></div>
    <div className="service-index">{[
      ["Brands & business", "Corporate · Products · Food & beverage", "/services/corporate-events"],
      ["People & celebrations", "Weddings · Families · Milestones", "/services/weddings"],
      ["Live & in the moment", "Concerts · Parties · Events", "/services/live-concerts"]
    ].map(([title,copy,href])=><Link key={title} href={href}><h3>{title}</h3><p>{copy}</p><span aria-hidden="true">↗</span></Link>)}</div>
  </section>;
}

