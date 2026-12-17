import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Database,
  Mail,
  Search,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";

const services = [
  {
    icon: Code2,
    title: "Web development",
    description:
      "Thoughtful, user-friendly websites and ecommerce experiences, designed to work beautifully across devices.",
  },
  {
    icon: Search,
    title: "SEO & digital marketing",
    description:
      "Search engine optimisation and digital campaigns that help more of the right people find your business.",
  },
  {
    icon: Database,
    title: "Business software",
    description:
      "Practical database, accounting, inventory, and human resource software for day-to-day operations.",
  },
  {
    icon: BadgeCheck,
    title: "ISO & trademark consulting",
    description:
      "Guidance for ISO and product certification, trademarks, copyrights, patents, and designs.",
  },
];

const clients = [
  "Costa Power Industries Pvt. Ltd.",
  "Kalyani SwitchGears",
  "Ophais Electric India Pvt. Ltd.",
  "Garud & Associates",
  "Mil India",
  "Costa UPS Power",
];

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero page-gutter" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-eyebrow">
              <span className="eyebrow-line" aria-hidden="true" />
              Web · Marketing · Technology
            </p>
            <h1 id="hero-title">
              Digital that
              <br />
              moves you <em>forward.</em>
            </h1>
            <p className="hero-intro">
              Sahil Multimedia helps businesses build their online presence
              with thoughtful web development, digital marketing, and practical
              technology solutions.
            </p>
            <div className="hero-actions">
              <Link className="button button-dark" href="#services">
                Explore our services <ArrowRight size={16} aria-hidden="true" />
              </Link>
              <a className="text-link" href="mailto:sales@sahilmultimedia.com">
                Talk to our team <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="hero-edition">
              <span className="edition-mark" aria-hidden="true" />
              <span>Digital solutions for business</span>
              <span className="edition-year">Mumbai · Thane · India</span>
            </div>
          </div>
          <div className="hero-visual" aria-label="Digital growth, thoughtfully connected">
            <div className="hero-visual-panel">
              <div className="hero-visual-top">
                <span>SAHIL MULTIMEDIA</span>
                <span className="hero-visual-status">
                  <span aria-hidden="true" />
                  BUILT FOR WHAT&apos;S NEXT
                </span>
              </div>
              <div className="hero-visual-art" aria-hidden="true">
                <span className="hero-visual-orbit hero-visual-orbit-one" />
                <span className="hero-visual-orbit hero-visual-orbit-two" />
                <span className="hero-visual-orbit hero-visual-orbit-three" />
                <span className="hero-visual-spark">✳</span>
                <span className="hero-visual-art-label">IDEAS INTO EXPERIENCES</span>
              </div>
              <div className="hero-visual-bottom">
                <div>
                  <span className="hero-visual-kicker">Your next chapter</span>
                  <p>Make your next move <em>matter.</em></p>
                </div>
                <span className="hero-visual-index">01 / 04</span>
              </div>
            </div>
            <div className="hero-floating-card">
              <span className="hero-floating-mark" aria-hidden="true">
                ✳
              </span>
              <span>
                <strong>15+ years</strong>
                <small>of digital experience</small>
              </span>
            </div>
          </div>
        </section>

        <div className="ticker" aria-label="Our services">
          <div className="ticker-inner">
            <span>Web development</span><i aria-hidden="true">✳</i>
            <span>Digital marketing</span><i aria-hidden="true">✳</i>
            <span>Business software</span><i aria-hidden="true">✳</i>
            <span>Growth consulting</span>
          </div>
        </div>

        <section className="services-section section-pad page-gutter" id="services">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow">What we do</p>
              <h2>Good ideas,<br />made useful.</h2>
              <p className="section-description">
                From your first website to your next growth campaign, we bring
                the digital pieces together.
              </p>
            </div>
            <Link className="section-link" href="#contact">
              Tell us what you need <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="services-grid">
            {services.map(({ icon: Icon, title, description }, index) => (
              <article className="service-card" key={title}>
                <div className="service-card-top">
                  <span className="service-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.5} />
                  </span>
                  <span className="service-number">0{index + 1}</span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="about-section page-gutter" id="about">
          <div className="about-visual">
            <div className="about-visual-card">
              <span className="about-visual-mark" aria-hidden="true">SM</span>
              <span className="eyebrow">A thoughtful digital partner</span>
              <p>People first.<br /><em>Progress always.</em></p>
              <span className="about-visual-caption">Strategy · Design · Technology</span>
            </div>
          </div>
          <div className="about-copy">
            <p className="eyebrow">About Sahil Multimedia</p>
            <h2>Built around<br />your next <em>big idea.</em></h2>
            <p>
              We help businesses bring their ideas to life through web
              development, digital marketing, and practical technology.
            </p>
            <p>
              With more than 15 years of directors&apos; experience, we pair
              business-minded thinking with a clear, useful customer experience.
            </p>
            <Link className="text-link" href="#contact">
              Let&apos;s build something useful <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="clients-section section-pad page-gutter" id="projects">
          <div className="section-topline">
            <div className="section-heading">
              <p className="eyebrow">Selected projects</p>
              <h2>Good company<br />to keep.</h2>
              <p className="section-description">
                We are proud to have worked with organisations across
                industries.
              </p>
            </div>
            <Link className="section-link" href="#contact">
              Start a conversation <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="client-grid">
            {clients.map((client, index) => (
              <div className="client-name" key={client}>
                <span className="client-index">0{index + 1}</span>
                <span>{client}</span>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
            ))}
          </div>
          <a
            className="project-highlight"
            href="https://www.upsbatteriesindia.com/"
            target="_blank"
            rel="noreferrer"
          >
            <span className="project-highlight-icon">
              <BriefcaseBusiness size={17} aria-hidden="true" />
            </span>
            <span>
              <strong>Costa UPS Power</strong>
              <small>Explore the Costa batteries website</small>
            </span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>

        <section className="contact-section section-pad page-gutter" id="contact">
          <div className="contact-intro">
            <p className="eyebrow">Let&apos;s talk</p>
            <h2>What can we<br />help you <em>build?</em></h2>
            <p>
              Have a project in mind or want to learn more about our services?
              Get in touch with the Sahil Multimedia team.
            </p>
            <a className="button button-dark" href="mailto:sales@sahilmultimedia.com">
              Email our team <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            <div className="contact-phones">
              <a href="tel:+919820710392">+91 98207 10392</a>
            </div>
          </div>
          <div className="office-list">
            <article className="office-card">
              <p className="eyebrow">Head office</p>
              <p>
                209, 2nd Floor, Infinity Business Park, MIDC Phase 1,
                Dombivli (East), Thane 421203
              </p>
            </article>
            <a className="office-email" href="mailto:sales@sahilmultimedia.com">
              <Mail size={16} aria-hidden="true" />
              sales@sahilmultimedia.com
              <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <footer className="site-footer page-gutter">
        <div className="footer-main">
          <Link className="footer-brand" href="#top">
            Sahil Multimedia
          </Link>
          <p>Digital ideas, made real.</p>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <Link href="#services">Services</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#contact">Contact</Link>
          </nav>
          <Link className="back-to-top" href="#top">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sahil Multimedia. All rights reserved.</span>
          <span>Made with care</span>
        </div>
      </footer>
    </>
  );
}