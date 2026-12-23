"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import PaperPlaneButton from "../ui/PaperPlaneButton";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="site-header" id="top">
      <div className="header-inner">
        <Link className="wordmark" href="/" onClick={closeMenu} aria-label="SAHIL Multimedia home">
          <Image
            src="/images/sahil-logo-full-v2.png"
            alt="SAHIL Multimedia — Digital Marketing and Technology Solution"
            width={141}
            height={56}
            className="brand-logo-full"
            priority
          />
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
          {navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                href={item.href}
                key={item.label}
                onClick={closeMenu}
                className={isActive ? "is-active" : undefined}
                aria-current={isActive ? "page" : undefined}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    className="nav-active-bar"
                    layoutId="nav-active-bar"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    aria-hidden="true"
                  />
                )}
              </Link>
            );
          })}
          <PaperPlaneButton
            className="nav-join"
            href="/contact"
            onClick={closeMenu}
            sentLabel="Sent"
          >
            Get in touch <ArrowUpRight size={14} strokeWidth={1.7} aria-hidden="true" />
          </PaperPlaneButton>
        </nav>
      </div>
      <motion.span
        className="site-scroll-progress"
        style={{ scaleX: smoothProgress }}
        aria-hidden="true"
      />
    </header>
  );
}
