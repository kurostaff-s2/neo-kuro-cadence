"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Lockup, Mark } from "./mark";

const LINKS = [
  { href: "/#technology", label: "Technology", match: null },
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
        Make contact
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
        <Link className="brand" href="/" onClick={close}>
          <Mark />
          <span className="brand__house">Cadence</span>
        </Link>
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
        <div className="mast__head">
          <div className="mast__brand">
            <Lockup />
            <p className="mast__summary">Kuro Cadence — hardware, system integration, and direct lifecycle support.</p>
          </div>
          <div className="mast__desk">
            <p>4th floor, Ayyappa Society Main Road, Madhapur, Hyderabad 500081</p>
            <p>Mon–Fri 8:30–18:00 · Sat 9:30–15:00 IST</p>
            <p className="mast__direct">
              <a className="num" href="tel:+919346892312">+91 93468 92312</a>
              <span aria-hidden="true"> · </span>
              <a href="mailto:info@kurocadence.com">info@kurocadence.com</a>
            </p>
          </div>
        </div>
        <div className="mast__row">
          <nav aria-label="Footer">
            <Link href="/#technology">Technology</Link>
            <Link href="/#environments">Where it lives</Link>
            <Link href="/about" aria-current={path === "/about" ? "page" : undefined}>About</Link>
            <Link href="/team" aria-current={path === "/team" ? "page" : undefined}>Team</Link>
            <Link href="/careers" aria-current={path === "/careers" ? "page" : undefined}>Careers</Link>
            <Link href="/contact" aria-current={path === "/contact" ? "page" : undefined}>Make contact</Link>
          </nav>
          <p className="mast__credits">
            Photographs: <a href="https://commons.wikimedia.org/wiki/File:CanoScan_5600F_main_PCB_top_view.jpg">Mister rf</a> (CC BY-SA 4.0); <a href="https://commons.wikimedia.org/wiki/File:Stripline_PCB_Filter.JPG">Binarysequence</a> (CC BY-SA 3.0). Via Wikimedia Commons.
          </p>
        </div>
      </div>
    </footer>
  );
}
