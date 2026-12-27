"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Phone, ArrowUpRight, ChevronDown } from "lucide-react";
import { navLinks, siteConfig } from "@/content/site";
import { featuredWorkCategories } from "@/content/work-categories";
import { MobileMenu } from "./MobileMenu";
import { StudioBrand } from "./StudioBrand";

function WorkMenu({ active, label }: { active: boolean; label: string }) {
  const [state, setState] = useState<"closed" | "preview" | "open">("closed");
  const open = state !== "closed";
  const toggle = useRef<HTMLButtonElement>(null);
  return (
    <div className="work-menu"
      onPointerEnter={event => { if (event.pointerType === "mouse" && !open) setState("preview"); }}
      onPointerLeave={event => {
        if (event.pointerType === "mouse" && !event.currentTarget.matches(":focus-within")) setState("closed");
      }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setState("closed"); }}
      onKeyDown={event => {
        if (event.key === "Escape") {
          setState("closed");
          toggle.current?.focus();
        }
      }}>
      <Link href="/work" aria-current={active ? "page" : undefined} onClick={() => setState("closed")}>{label}</Link>
      <button type="button" aria-label="Work categories" aria-expanded={open} aria-controls="work-collections"
        ref={toggle} onClick={() => setState(state === "open" ? "closed" : "open")}>
        <ChevronDown size={14} aria-hidden="true" />
      </button>
      <ul hidden={!open} id="work-collections">
        {featuredWorkCategories.map(item => (
          <li key={item.slug}>
            <Link href={`/work/${item.slug}`} onClick={() => setState("closed")}>
              {item.workLabel ?? item.label} <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function HeroScopedNavbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  return (
    <header className="studio-header">
      <div className="site-shell header-bar">
        <StudioBrand />
        <nav aria-label="Main navigation">
          {navLinks.map(({ label, href }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return href === "/work"
              ? <WorkMenu key={href} label={label} active={active} />
              : <Link key={href} href={href} aria-current={active ? "page" : undefined}>{label}</Link>;
          })}
        </nav>
        <div className="header-tools">
          <a className="call" href={siteConfig.contact.phoneHref} aria-label={`Call ${siteConfig.contact.leadCreative} ${siteConfig.contact.displayPhone}`}>
            <Phone size={15} aria-hidden="true"/><span>{siteConfig.contact.displayPhone}</span>
          </a>
          {pathname !== "/" && pathname !== "/book" && <Link className="studio-button header-book" href="/book">Book a Shoot <ArrowUpRight size={16} aria-hidden="true"/></Link>}
          <button className="studio-icon-button menu-trigger" aria-label="Open menu" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={() => setMenuOpen(true)}>
            <Menu size={23} aria-hidden="true"/>
          </button>
        </div>
      </div>
      <MobileMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}
