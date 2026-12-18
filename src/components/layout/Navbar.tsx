"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link className="wordmark" href="/" onClick={closeMenu} aria-label="SAHIL Multimedia home">
          <Image
            src="/images/sahil-multimedia-tab.gif"
            alt=""
            width={64}
            height={58}
            className="brand-logo"
            unoptimized
          />
          <span className="brand-copy">
            <strong>SAHIL</strong>
            <span>MULTIMEDIA</span>
            <small>Crafting the web, owning the scroll</small>
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>

        <nav
          className={`primary-navigation${menuOpen ? " is-open" : ""}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          {navigation.map((item) => (
            <Link href={item.href} key={item.label} onClick={closeMenu}>
              {item.label}
            </Link>
          ))}
          <Link className="nav-join" href="/contact" onClick={closeMenu}>
            Get in touch <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </header>
  );
}
