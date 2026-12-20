"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone } from "lucide-react";
import { ThemeToggle } from "./ThemeToggle";
import { MobileMenu } from "./MobileMenu";
import { StudioBrand } from "./StudioBrand";
import { navLinks, siteConfig } from "@/content/site";
import styles from "./HeroScopedNavbar.module.css";

export function HeroScopedNavbar() {
  const [expanded, setExpanded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => { setExpanded(true); }, [pathname]);

  useEffect(() => {
    let frame = 0;
    let previous = window.scrollY;
    let run = 0;
    const hover = matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    function update() {
      frame = 0;
      const position = Math.max(0, window.scrollY);
      const delta = position - previous;
      previous = position;
      if (position < 80 || reduced.matches || menuOpen || content.current?.querySelector(":focus-visible")
        || (hover.matches && content.current?.matches(":hover"))) {
        run = 0;
        setExpanded(true);
        return;
      }
      if (!delta) return;
      run = Math.sign(delta) === Math.sign(run) ? run + delta : delta;
      if (run > 12) setExpanded(false);
      else if (run < -12) setExpanded(true);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [menuOpen]);

  return (
    <>
      <header className={`studio-header ${styles.header}`} data-hidden={!expanded && !menuOpen}
        onFocusCapture={() => setExpanded(true)}>
        <div className={styles.capsule}>
          <div
            id="studio-header-content"
            ref={content}
            className={styles.content}
          >
            <StudioBrand />
            <nav className={styles.nav} aria-label="Main navigation">
              {navLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  prefetch={false}
                  aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className={styles.actions}>
              <Link className={`studio-button studio-button--gold ${styles.book}`} href="/book" aria-current={pathname === "/book" ? "page" : undefined}>
                Book a Shoot
              </Link>
              <ThemeToggle />
              <a className={`studio-icon-button ${styles.call}`} href={siteConfig.contact.phoneHref} aria-label={`Call lead creative ${siteConfig.contact.leadCreative}`}>
                <Phone size={17} aria-hidden="true" />
              </a>
              <button
                className={`studio-icon-button ${styles.menu}`}
                type="button"
                aria-label="Open menu"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(true)}
              >
                <Menu size={21} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
