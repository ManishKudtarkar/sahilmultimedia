import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from "lucide-react";
import ContactForm from "../../components/contact/ContactForm";

export const metadata: Metadata = {
  title: "Contact | SAHIL Multimedia",
  description:
    "Contact SAHIL Multimedia in Thane and Mumbai to discuss web development, digital marketing, business software, or certification consulting.",
};

const MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=Infinity+Business+Park+MIDC+Phase+1+Dombivli+East+Thane+421203";

const MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Infinity%20Business%20Park%20MIDC%20Phase%201%20Dombivli%20East%20Thane%20421203&t=&z=15&ie=UTF8&iwloc=&output=embed";

const nextSteps = [
  {
    title: "Share your requirement",
    description:
      "Send a quick note about your business, service interest, or challenge.",
  },
  {
    title: "Quick discovery call",
    description:
      "We discuss your goals, timeline, and what matters most for your team.",
  },
  {
    title: "Clear next steps",
    description:
      "You get a straightforward recommendation tailored to your scope.",
  },
];

export default function ContactPage() {
  return (
    <main className="inner-page contact-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">Let&apos;s talk</p>
        <h1>
          What can we help you <em>build?</em>
        </h1>
        <p className="inner-lead">
          Tell us what you&apos;re working on. We&apos;ll help you find a clear
          next step for your business.
        </p>
      </section>

      <section className="contact-layout-section page-gutter">
        <div className="contact-layout-grid">
          <div className="contact-sidebar">
            <div className="contact-sidebar-head">
              <p className="eyebrow">Direct contact</p>
              <h2>
                Good things start with <em>hello.</em>
              </h2>
              <p>
                Prefer calling or emailing directly? Reach our team using any of
                the options below.
              </p>
            </div>

            <div className="office-list">
              <article className="office-card contact-detail-card">
                <span className="office-icon" aria-hidden="true">
                  <Mail size={17} />
                </span>
                <div>
                  <p className="eyebrow">Email</p>
                  <a href="mailto:sales@sahilmultimedia.com">
                    sales@sahilmultimedia.com
                  </a>
                </div>
              </article>

              <article className="office-card contact-detail-card">
                <span className="office-icon" aria-hidden="true">
                  <Phone size={17} />
                </span>
                <div>
                  <p className="eyebrow">Call</p>
                  <a href="tel:+919820710392">+91 98207 10392</a>
                </div>
              </article>

              <article className="office-card contact-detail-card">
                <span className="office-icon" aria-hidden="true">
                  <MapPin size={17} />
                </span>
                <div>
                  <p className="eyebrow">Head office</p>
                  <p>
                    209, 2nd Floor, Infinity Business Park, MIDC Phase 1,
                    Dombivli (East), Thane 421203
                  </p>
                  <a
                    className="contact-directions-link"
                    href={MAPS_LINK}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Open in Google Maps <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </article>

              <article className="office-card contact-detail-card">
                <span className="office-icon" aria-hidden="true">
                  <Clock size={17} />
                </span>
                <div>
                  <p className="eyebrow">Serving</p>
                  <p>Mumbai, Thane, and growing businesses across India</p>
                </div>
              </article>
            </div>

            <div className="contact-next-steps">
              <p className="eyebrow">What happens next</p>
              <ol>
                {nextSteps.map((step) => (
                  <li key={step.title}>
                    <span><Check size={14} aria-hidden="true" /></span>
                    <div>
                      <strong>{step.title}</strong>
                      <p>{step.description}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <ContactForm />
        </div>
      </section>

      <section className="contact-map-section page-gutter">
        <div className="contact-map-card">
          <div className="contact-map-header">
            <div>
              <p className="eyebrow">Visit our office</p>
              <h2>Infinity Business Park, Dombivli (East)</h2>
            </div>
            <a
              className="text-link"
              href={MAPS_LINK}
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="contact-map-frame">
            <iframe
              src={MAPS_EMBED_URL}
              title="SAHIL Multimedia head office location map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>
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
