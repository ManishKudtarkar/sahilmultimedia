import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Sahil Multimedia — Digital solutions that move you forward",
  description:
    "Web development, digital marketing, business software, and certification consulting for growing businesses in Mumbai and Thane.",
};

const serviceHighlights = [
  {
    number: "01",
    title: "Build your presence",
    description:
      "Thoughtful websites and ecommerce experiences made for your customers and your goals.",
  },
  {
    number: "02",
    title: "Grow your reach",
    description:
      "SEO and digital campaigns that help the right people find your business.",
  },
  {
    number: "03",
    title: "Work smarter",
    description:
      "Practical software and consulting that make day-to-day business easier.",
  },
];

const clients = [
  "Costa Power Industries Pvt. Ltd.",
  "Kalyani SwitchGears",
  "Ophais Electric India Pvt. Ltd.",
];

export default function Home() {
  return (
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
            We help ambitious businesses turn good ideas into a stronger
            digital presence—with thoughtful design, useful technology, and
            marketing that moves people.
          </p>
          <div className="hero-actions">
            <Link className="button button-dark" href="/services">
              Explore our services <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link className="text-link" href="/contact">
              Talk to our team <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>
          <div className="hero-edition">
            <span className="edition-mark" aria-hidden="true" />
            <span>Digital solutions for business</span>
            <span className="edition-year">Mumbai · Thane · India</span>
          </div>
          <Link className="hero-scroll-link" href="#home-services">
            Discover what we do <ArrowDown size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="hero-visual" aria-label="Sahil Multimedia brand">
          <div className="hero-visual-panel">
            <div className="hero-visual-top">
              <span>SAHIL MULTIMEDIA</span>
              <span className="hero-visual-status">
                <span aria-hidden="true" />
                BUILT FOR WHAT&apos;S NEXT
              </span>
            </div>
            <div className="hero-visual-art" aria-hidden="true">
              <Image
                src="/images/sahil-multimedia-tab.gif"
                alt=""
                width={350}
                height={310}
                className="hero-brand-art"
                unoptimized
              />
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
            <span className="hero-floating-mark" aria-hidden="true">✳</span>
            <span>
              <strong>15+ years</strong>
              <small>of directors&apos; experience</small>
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

      <section className="home-services section-pad page-gutter" id="home-services">
        <div className="section-topline">
          <div className="section-heading">
            <p className="eyebrow">What we do</p>
            <h2>Make your next<br />move matter.</h2>
            <p className="section-description">
              Bring the right digital pieces together with one team by your side.
            </p>
          </div>
          <Link className="section-link" href="/services">
            Explore all services <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="services-grid home-service-grid">
          {serviceHighlights.map((service) => (
            <Link className="service-card home-service-card" href="/services" key={service.number}>
              <span className="service-number">{service.number}</span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <span className="home-card-link">
                Discover more <ArrowRight size={15} aria-hidden="true" />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="about-section page-gutter">
        <div className="about-visual">
          <div className="about-visual-card">
            <span className="about-visual-mark" aria-hidden="true">
              <Image
                src="/images/sahil-multimedia-tab.gif"
                alt=""
                width={112}
                height={100}
                unoptimized
              />
            </span>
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
          <Link className="text-link" href="/about">
            Get to know us <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="home-clients section-pad page-gutter">
        <div className="section-topline">
          <div className="section-heading">
            <p className="eyebrow">Selected projects</p>
            <h2>Good company<br />to keep.</h2>
          </div>
          <Link className="section-link" href="/projects">
            See our work <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
        <div className="client-grid">
          {clients.map((client, index) => (
            <Link
              className="client-name"
              href="/projects"
              key={client}
              aria-label={`View projects including ${client}`}
            >
              <span className="client-index">0{index + 1}</span>
              <span>{client}</span>
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <section className="home-cta page-gutter" aria-labelledby="home-cta-title">
        <div>
          <p className="eyebrow">Have a project in mind?</p>
          <h2 id="home-cta-title">Let&apos;s make it <em>happen.</em></h2>
        </div>
        <Link className="button button-dark" href="/contact">
          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
        </Link>
      </section>
    </main>
  );
}
