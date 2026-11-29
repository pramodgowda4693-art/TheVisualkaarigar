"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { navLinks, siteConfig } from "@/content/site";
import { ThemeToggle } from "./ThemeToggle";

export function MobileMenu({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const menu = dialog.current;
    if (!menu || !isOpen) return;

    const desktop = window.matchMedia("(min-width: 1200px)");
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
        {navLinks.map(({ label, href }) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            aria-current={pathname === href || pathname.startsWith(`${href}/`) ? "page" : undefined}
          >
            {label}
          </Link>
        ))}
      </nav>
      <div className="mobile-services"><Link href="/services/weddings" onClick={close}>Weddings</Link><Link href="/services/corporate-events" onClick={close}>Corporate</Link><Link href="/services/celebrations" onClick={close}>Celebrations</Link><Link href="/services/live-concerts" onClick={close}>Live events</Link></div>
      <a className="studio-button studio-button--gold" href={siteConfig.contact.phoneHref}>Call Kartik · {siteConfig.contact.displayPhone}</a>
      <div className="studio-actions"><a href={siteConfig.social.instagram} target="_blank" rel="noreferrer">Instagram</a><ThemeToggle /></div>
    </dialog>
  );
}
