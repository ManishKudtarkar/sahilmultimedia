import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const navigation = [
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

export default function SiteFooter() {
  return (
    <footer className="site-footer page-gutter">
      <div className="footer-main">
        <Link className="footer-brand" href="/">
          <Image
            src="/images/sahil-multimedia-tab.gif"
            alt=""
            width={58}
            height={52}
            className="footer-logo"
            unoptimized
          />
          <span className="brand-copy">
            <strong>Sahil</strong>
            <span>MULTIMEDIA</span>
            <small>Crafting the web, owning the scroll</small>
          </span>
        </Link>
        <p>Digital ideas, made real.</p>
        <nav className="footer-navigation" aria-label="Footer navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.label}>
              {item.label}
            </Link>
          ))}
        </nav>
        <Link className="back-to-top" href="/">
          Back to top <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </div>
      <div className="footer-bottom">
        <span>© 2026 Sahil Multimedia. All rights reserved.</span>
        <span>Made with care</span>
      </div>
    </footer>
  );
}
