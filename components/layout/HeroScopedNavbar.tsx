"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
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
  const { scrollY } = useScroll();
  const reduceMotion = useReducedMotion();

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

  useMotionValueEvent(scrollY, "change", latest => {
    const position = Math.max(0, latest);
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
  });

  return (
    <>
      <header className={`studio-header ${styles.header}`} data-collapsed={!expanded}>
        <motion.div
          className={styles.capsule}
          initial={false}
          animate={{ width: expanded ? "auto" : 52 }}
          transition={reduceMotion ? { duration: 0 } : { type: "spring", damping: 25, stiffness: 310 }}
        >
          <motion.div
            id="studio-header-content"
            ref={content}
            className={styles.content}
            aria-hidden={!expanded}
            initial={false}
            animate={{ opacity: expanded ? 1 : 0, x: expanded || reduceMotion ? 0 : -12 }}
            transition={{ duration: reduceMotion ? 0 : .18, delay: expanded && !reduceMotion ? .08 : 0 }}
          >
            <StudioBrand />
            <nav className={styles.nav} aria-label="Main navigation">
              {navLinks.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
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
          </motion.div>
          <motion.button
            className={styles.expand}
            type="button"
            aria-label="Expand navigation"
            aria-controls="studio-header-content"
            aria-expanded={expanded}
            disabled={expanded}
            initial={false}
            animate={{ opacity: expanded ? 0 : 1, scale: expanded && !reduceMotion ? .78 : 1 }}
            transition={{ duration: reduceMotion ? 0 : .18, delay: expanded || reduceMotion ? 0 : .09 }}
            onClick={() => {
              focusOnExpand.current = true;
              changeExpanded(true, window.scrollY);
            }}
          >
            <Menu size={22} aria-hidden="true" />
          </motion.button>
        </motion.div>
      </header>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
