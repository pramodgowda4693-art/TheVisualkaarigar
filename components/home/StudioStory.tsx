import Link from "next/link";
import { siteConfig } from "@/content/site";

export function StudioStory({ showLink = true }: { showLink?: boolean }) {
  return <section className="studio-introduction studio-section site-shell" aria-labelledby="studio-story-title">
    <p className="studio-kicker">The people behind the perspective</p>
    <div><h2 className="studio-title" id="studio-story-title">Four perspectives.<br /><em>One creative vision.</em></h2>
    <div className="intro-columns"><p>We are Team TVK. A small collective of image makers, drawn to honest expressions, beautiful light and the details that make a story yours.</p><div><p>Led by founder {siteConfig.contact.founder}, we bring a considered eye to every shoot, from a quiet portrait to a room full of energy.</p>{showLink && <Link className="studio-text-link" href="/about">Get to know the studio</Link>}</div></div></div>
  </section>;
}

