"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

const LINKS = [
  { href: "/#record", label: "The record", match: null },
  { href: "/about", label: "About", match: "/about" },
  { href: "/team", label: "Team", match: "/team" },
  { href: "/careers", label: "Careers", match: "/careers" },
];

function NavLinks({ path, onNavigate }) {
  return (
    <>
      {LINKS.map((link) => (
        <Link key={link.href} href={link.href} aria-current={path === link.match ? "page" : undefined} onClick={onNavigate}>
          {link.label}
        </Link>
      ))}
      <Link className="btn btn--primary btn--sm" href="/contact" aria-current={path === "/contact" ? "page" : undefined} onClick={onNavigate}>
        Open a brief
      </Link>
    </>
  );
}

export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header className="slab">
      <div className="container slab__in">
        <Link className="wordmark" href="/" onClick={close}>Kuro Cadence</Link>
        <button className="nav-toggle" type="button" aria-expanded={open} aria-controls="site-nav" onClick={() => setOpen((v) => !v)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav className={open ? "slab__nav is-open" : "slab__nav"} id="site-nav" aria-label="Main">
          <NavLinks path={path} onNavigate={close} />
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  const path = usePathname();
  return (
    <footer className="mast">
      <div className="container">
        <p className="display mast__name" aria-hidden="true"><span>Kuro Cadence</span></p>
        <div className="mast__row">
          <nav aria-label="Footer">
            <Link href="/#record">The record</Link>
            <Link href="/about" aria-current={path === "/about" ? "page" : undefined}>About</Link>
            <Link href="/team" aria-current={path === "/team" ? "page" : undefined}>Team</Link>
            <Link href="/careers" aria-current={path === "/careers" ? "page" : undefined}>Careers</Link>
            <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined}>Open a brief</Link>
          </nav>
          <p className="mast__desk">Hyderabad · Mon–Fri 8:30–18:00 · Sat 9:30–15:00 · <a href="mailto:info@kurocadence.com">info@kurocadence.com</a></p>
        </div>
      </div>
    </footer>
  );
}
