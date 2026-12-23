import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";

export const metadata: Metadata = {
  title: "Contact | SAHIL Multimedia",
  description:
    "Contact SAHIL Multimedia to discuss web development, digital marketing, business software, or consulting.",
};

export default function ContactPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">Let&apos;s talk</p>
        <h1>What can we help you <em>build?</em></h1>
        <p className="inner-lead">
          Tell us what you&apos;re working on. We&apos;ll help you find a clear
          next step for your business.
        </p>
      </section>

      <section className="contact-section contact-page-section section-pad page-gutter">
        <div className="contact-intro">
          <p className="eyebrow">Start a conversation</p>
          <h2>Good things start with <em>hello.</em></h2>
          <p>
            Share a little about your project or the challenge you&apos;re
            looking to solve, and our team will be in touch.
          </p>
          <PaperPlaneButton
            className="button button-dark"
            href="mailto:sales@sahilmultimedia.com"
            sentLabel="Sent"
          >
            Email our team <ArrowUpRight size={16} aria-hidden="true" />
          </PaperPlaneButton>
        </div>
        <div className="office-list">
          <article className="office-card contact-detail-card">
            <span className="office-icon" aria-hidden="true"><Mail size={17} /></span>
            <div>
              <p className="eyebrow">Email</p>
              <a href="mailto:sales@sahilmultimedia.com">sales@sahilmultimedia.com</a>
            </div>
          </article>
          <article className="office-card contact-detail-card">
            <span className="office-icon" aria-hidden="true"><Phone size={17} /></span>
            <div>
              <p className="eyebrow">Call</p>
              <a href="tel:+919820710392">+91 98207 10392</a>
            </div>
          </article>
          <article className="office-card contact-detail-card">
            <span className="office-icon" aria-hidden="true"><MapPin size={17} /></span>
            <div>
              <p className="eyebrow">Head office</p>
              <p>
                209, 2nd Floor, Infinity Business Park, MIDC Phase 1,
                Dombivli (East), Thane 421203
              </p>
            </div>
          </article>
        </div>
      </section>

      <section className="contact-page-note page-gutter">
        <p>Based in Thane, working with businesses wherever they are.</p>
        <Link className="text-link" href="/services">
          Explore our services <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
