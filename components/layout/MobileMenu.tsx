"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { navLinks, siteConfig } from "@/content/site";
import { featuredWorkCategories } from "@/content/work-categories";
import { ThemeToggle } from "./ThemeToggle";

export function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const menu = dialog.current;
    if (!menu || !isOpen) return;

    const desktop = window.matchMedia("(min-width: 820px)");
    const closeOnDesktop = () => {
      if (desktop.matches) menu.close();
    };
    menu.showModal();
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      desktop.removeEventListener("change", closeOnDesktop);
      if (menu.open) menu.close();
    };
  }, [isOpen]);

  const close = () => dialog.current?.close();

  return (
    <dialog className="studio-menu" ref={dialog} onClose={onClose} aria-labelledby="menu-title">
      <div className="studio-menu__head">
        <p id="menu-title">{siteConfig.name}</p>
        <button type="button" className="studio-icon-button" onClick={close} aria-label="Close menu">
          <X size={24} aria-hidden="true" />
        </button>
      </div>
      <nav className="studio-menu__links" aria-label="Mobile navigation">
        {navLinks.map(({ label, href }, index) => (
          <Link
            key={href}
            href={href}
            style={{ "--menu-item": index } as CSSProperties}
            onClick={close}
            aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <nav className="mobile-services" aria-label="Work categories">
        {featuredWorkCategories.map(category => (
          <Link href={`/work/${category.slug}`} key={category.slug} onClick={close} aria-current={pathname === `/work/${category.slug}` ? "page" : undefined}>{category.label}</Link>
        ))}
      </nav>
      <Link className="studio-button studio-button--gold" href="/book" onClick={close}>Book a Shoot</Link>
      <div className="mobile-services mobile-useful-links">
        <Link href="/pricing" onClick={close}>Pricing</Link>
        <Link href="/about#faq" onClick={close}>FAQs</Link>
        <a href={siteConfig.contact.phoneHref}>Call Kartik</a>
      </div>
      <div className="studio-actions"><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Instagram</a><ThemeToggle /></div>
    </dialog>
  );
}
