import Link from "next/link";
import { siteConfig } from "@/content/site";
import { featuredWorkCategories } from "@/content/work-categories";

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M7 2a5 5 0 0 0-5 5v10a5 5 0 0 0 5 5h10a5 5 0 0 0 5-5V7a5 5 0 0 0-5-5H7Zm0 2h10a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Zm10.5 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2ZM12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10Zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6Z" /></svg>;
}

export function Footer() {
  return (
    <footer id="site-footer" className="studio-footer" aria-label="The Visual Kaarigar">
      <div className="site-shell footer-inner">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link className="footer-brand-lockup" href="/" aria-label="The Visual Kaarigar home">
              <span className="footer-brand-mark" aria-hidden="true" />
              <span className="footer-brand-name">The Visual<br />Kaarigar</span>
            </Link>
            <p className="footer-brand-blurb">Photography and cinematography for people, brands and live experiences.</p>
            <p className="footer-brand-blurb">Based in Bengaluru. Available for assignments across locations.</p>
          </div>
          <nav className="footer-col" aria-label="Explore TVK">
            <h2 className="footer-col-title">Work</h2>
            <ul className="footer-link-list">
              {featuredWorkCategories.map(category => <li key={category.slug}><Link href={`/work/${category.slug}`}>{category.label}</Link></li>)}
            </ul>
          </nav>
          <nav className="footer-col" aria-label="Studio information">
            <h2 className="footer-col-title">Studio</h2>
            <ul className="footer-link-list">
              <li><Link href="/about">About</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/gallery">Gallery</Link></li>
              <li><Link href="/blog">Journal</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/about#faq">FAQs</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </nav>
          <div className="footer-col footer-contact">
            <h2 className="footer-col-title">Get in touch</h2>
            <ul className="footer-link-list footer-contact-list">
              <li className="footer-creative">{siteConfig.contact.leadCreative} · Lead Creative</li>
              <li><a href={siteConfig.contact.phoneHref}>
                <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m6.6 2 3.1 5.4-2.2 2.2a15 15 0 0 0 6.9 6.9l2.2-2.2 5.4 3.1-.6 3.1a2 2 0 0 1-2 1.5C9.9 21.2 2.8 14.1 2 4.6a2 2 0 0 1 1.5-2L6.6 2Z" /></svg>
                <span>{siteConfig.contact.displayPhone}</span>
              </a></li>
              <li><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer"><InstagramIcon /><span>@{siteConfig.social.instagramHandle}</span></a></li>
              <li><Link href="/book">Prepare a project enquiry</Link></li>
            </ul>
          </div>
          <div className="footer-project">
            <p className="footer-col-title">Your story starts here</p>
            <h2>Something in mind?<br /><em>Let’s make it a story.</em></h2>
            <a className="footer-project-cta" href={siteConfig.contact.phoneHref}>Talk to Kartik
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M4 12h15M13 6l6 6-6 6" /></svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-signoff">
            <a className="footer-social" href={siteConfig.social.instagram} target="_blank" rel="noreferrer" aria-label="TVK on Instagram"><InstagramIcon /></a>
            <p>© {new Date().getFullYear()} The Visual Kaarigar</p>
          </div>
          <nav className="footer-legal" aria-label="Legal and page controls">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <a href="#top">Back to top <span aria-hidden="true">↑</span></a>

          </nav>
        </div>
      </div>
    </footer>
  );
}
