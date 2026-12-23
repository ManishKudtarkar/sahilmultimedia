import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import BackToTopButton from "./BackToTopButton";
import PaperPlaneButton from "../ui/PaperPlaneButton";

const navigation = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-inner page-gutter">
        <div className="footer-grid">
          <div className="footer-col-brand">
            <Link className="footer-brand" href="/" aria-label="SAHIL Multimedia home">
              <span className="footer-logo-wrap">
                <Image
                  src="/images/sahil-logo-icon.png"
                  alt=""
                  width={56}
                  height={46}
                  className="footer-logo"
                />
              </span>
              <span className="footer-brand-copy">
                <strong>SAHIL</strong>
                <span>MULTIMEDIA</span>
                <small>Digital Marketing and Technology Solution</small>
              </span>
            </Link>
            <p className="footer-tagline">
              Helping growing businesses build, market, and scale with confidence in Mumbai and Thane.
            </p>
            <PaperPlaneButton
              className="footer-cta-link"
              href="/contact"
              tone="light"
              sentLabel="Sent"
            >
              Start a project <ArrowUpRight size={15} aria-hidden="true" />
            </PaperPlaneButton>
          </div>

          <nav className="footer-col" aria-label="Footer navigation">
            <h3 className="footer-heading">Explore</h3>
            <ul className="footer-links">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-col">
            <h3 className="footer-heading">Get in touch</h3>
            <ul className="footer-contact-list">
              <li>
                <Mail size={15} aria-hidden="true" />
                <a href="mailto:sales@sahilmultimedia.com">sales@sahilmultimedia.com</a>
              </li>
              <li>
                <Phone size={15} aria-hidden="true" />
                <a href="tel:+919820710392">+91 98207 10392</a>
              </li>
              <li>
                <MapPin size={15} aria-hidden="true" />
                <span>
                  209, 2nd Floor, Infinity Business Park, MIDC Phase 1,
                  Dombivli (East), Thane 421203
                </span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <span>© 2026 SAHIL Multimedia. All rights reserved.</span>
          <BackToTopButton />
        </div>
      </div>
    </footer>
  );
}
