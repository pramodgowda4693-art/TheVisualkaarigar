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

const scrollThreshold = 150;
const expandDistance = 80;
const collapseDistance = 12;

export function HeroScopedNavbar() {
  const [expanded, setExpanded] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const content = useRef<HTMLDivElement>(null);
  const focusOnExpand = useRef(false);
  const scroll = useRef({ expanded: true, edge: 0 });
  const pathname = usePathname();

  function changeExpanded(value: boolean, y: number) {
    scroll.current = { expanded: value, edge: y };
    setExpanded(value);
  }

  useEffect(() => {
    changeExpanded(true, window.scrollY);
  }, [pathname]);

  useEffect(() => {
    if (!content.current) return;
    content.current.inert = !expanded;
    if (expanded && focusOnExpand.current) {
      focusOnExpand.current = false;
      content.current.querySelector<HTMLElement>("a")?.focus({ preventScroll: true });
    }
  }, [expanded]);

  useEffect(() => {
    let frame = 0;
    function update() {
      frame = 0;
      const position = Math.max(0, window.scrollY);
      const state = scroll.current;
      if (menuOpen || content.current?.querySelector(":focus-visible")) {
        state.edge = position;
        return;
      }

      if (state.expanded) {
        state.edge = Math.min(state.edge, position);
        if (position > scrollThreshold && position - state.edge >= collapseDistance) {
          changeExpanded(false, position);
        }
      } else {
        state.edge = Math.max(state.edge, position);
        if (position <= scrollThreshold || state.edge - position >= expandDistance) {
          changeExpanded(true, position);
        }
      }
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
      <header className={`studio-header ${styles.header}`} data-collapsed={!expanded}>
        <div className={styles.capsule}>
          <div
            id="studio-header-content"
            ref={content}
            className={styles.content}
            aria-hidden={!expanded}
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
          <button
            className={styles.expand}
            type="button"
            aria-label="Expand navigation"
            aria-controls="studio-header-content"
            aria-expanded={expanded}
            disabled={expanded}
            onClick={() => {
              focusOnExpand.current = true;
              changeExpanded(true, window.scrollY);
            }}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </header>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
