import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BriefcaseBusiness,
  Code2,
  Database,
  Mail,
  MapPin,
  Search,
  Share2,
} from "lucide-react";
import Navbar from "../components/layout/Navbar";

const services = [
  {
    icon: Code2,
    title: "Web development",
    description:
      "Thoughtful, user-friendly websites and ecommerce experiences, designed to work beautifully across devices.",
    href: "https://www.sahilmultimedia.com/website-development",
    number: "01",
  },
  {
    icon: Search,
    title: "SEO & digital marketing",
    description:
      "Search engine optimisation and digital campaigns that help more of the right people find your business.",
    href: "https://www.sahilmultimedia.com/digital-marketing",
    number: "02",
  },
  {
    icon: Share2,
    title: "Social media marketing",
    description:
      "Build awareness, reach potential customers, and create a more consistent presence across social platforms.",
    href: "https://www.sahilmultimedia.com/search-engine-optimization",
    number: "03",
  },
  {
    icon: Mail,
    title: "Email marketing",
    description:
      "Connect with prospective customers through purposeful, effective email campaigns.",
    href: "https://www.sahilmultimedia.com/email-marketing",
    number: "04",
  },
  {
    icon: Database,
    title: "Business software",
    description:
      "Practical database, accounting, inventory, and human resource software for day-to-day operations.",
    href: "https://www.sahilmultimedia.com/inventory-software",
    number: "05",
  },
  {
    icon: BadgeCheck,
    title: "ISO & trademark consulting",
    description:
      "Guidance and consultation for ISO and product certification, trademarks, copyrights, patents, and designs.",
    href: "https://www.sahilmultimedia.com/iso-certificate",
    number: "06",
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

const offices = [
  {
    label: "Head office",
    address:
      "209, 2nd Floor, Infinity Business Park, Behind Pendharkar College, MIDC Phase 1, Dombivli (East), Thane 421203",
  },
  {
    label: "Registered office",
    address:
      "E 705, Lake Castle, Opposite Gauripada Lake, Milindnagar, Kalyan (West), Thane 421301",
  },
];

function SectionEyebrow({ children }: { children: React.ReactNode }) {
  return <p className="eyebrow">{children}</p>;
}

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <section className="hero page-gutter" aria-labelledby="hero-title">
          <div className="hero-copy">
            <SectionEyebrow>
              Web · Marketing · Technology
            </SectionEyebrow>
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
          <div className="hero-visual">
            <div className="hero-image-frame">
              <Image
                src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1800&q=90"
                alt="A developer working at a computer in a bright studio"
                fill
                priority
                sizes="(max-width: 760px) 100vw, 52vw"
                className="cover-image"
              />
              <div className="hero-image-caption">
                <span>Ideas into experiences</span>
                <span>Web · Creative · Technology</span>
              </div>
            </div>
            <div className="hero-note">
              <span className="note-star" aria-hidden="true">
                ✳
              </span>
              <span>Built around your<br />next big idea.</span>
            </div>
            <a className="scroll-cue" href="#services" aria-label="Scroll to our services">
              <span>Discover what we do</span>
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
        </section>

        <div className="ticker" aria-label="Sahil Multimedia services">
          <div className="ticker-inner">
            <span>Web development</span><i aria-hidden="true">✳</i>
            <span>Digital marketing</span><i aria-hidden="true">✳</i>
            <span>Business software</span><i aria-hidden="true">✳</i>
            <span>Email marketing</span><i aria-hidden="true">✳</i>
          </div>
        </div>

        <section className="services-section section-pad page-gutter" id="services">
          <div className="section-topline">
            <div className="section-heading">
              <SectionEyebrow>What we do</SectionEyebrow>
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
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={service.number}>
                  <div className="service-card-top">
                    <span className="service-icon" aria-hidden="true">
                      <Icon size={20} strokeWidth={1.5} />
                    </span>
                    <span className="service-number">{service.number}</span>
                  </div>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link href={service.href} className="service-link">
                    Explore service <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        <section className="about-section page-gutter" id="about">
          <div className="about-visual">
            <Image
              src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1500&q=85"
              alt="A team working together around a table"
              fill
              sizes="(max-width: 760px) 100vw, 50vw"
              className="cover-image"
            />
            <span className="about-image-note">A team built around ideas</span>
          </div>
          <div className="about-copy">
            <SectionEyebrow>About Sahil Multimedia</SectionEyebrow>
            <h2>People first.<br />Progress always.</h2>
            <p>
              Sahil Multimedia is an internet and technology solutions
              provider, helping businesses with website design, ecommerce,
              software development, CRM, mobile apps, SEO, and digital
              marketing.
            </p>
            <p>
              With more than 15 years of directors&apos; experience, our team
              brings practical knowledge and business-minded ideas to every
              project. We believe a clear, useful customer experience is the
              foundation of meaningful results.
            </p>
            <Link className="button button-dark" href="https://www.sahilmultimedia.com/aboutus">
              More about us <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section className="clients-section section-pad page-gutter" id="projects">
          <div className="section-topline">
            <div className="section-heading">
              <SectionEyebrow>Selected projects</SectionEyebrow>
              <h2>Good company<br />to keep.</h2>
              <p className="section-description">
                We are proud to have worked with organisations across
                industries.
              </p>
            </div>
            <Link className="section-link" href="https://www.sahilmultimedia.com/">
              See our work <ArrowUpRight size={15} aria-hidden="true" />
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
          <a className="project-highlight" href="https://www.upsbatteriesindia.com/" target="_blank" rel="noreferrer">
            <span className="project-highlight-icon"><BriefcaseBusiness size={17} aria-hidden="true" /></span>
            <span><strong>Costa UPS Power</strong><small>Explore the Costa batteries website</small></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </section>

        <section className="contact-section section-pad page-gutter" id="contact">
          <div className="contact-intro">
            <SectionEyebrow>Let&apos;s talk</SectionEyebrow>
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
              <a href="tel:+918655672283">+91 86556 72283</a>
            </div>
          </div>
          <div className="office-list">
            {offices.map((office) => (
              <article className="office-card" key={office.label}>
                <div className="office-heading">
                  <span className="office-icon"><MapPin size={17} aria-hidden="true" /></span>
                  <span className="eyebrow">{office.label}</span>
                </div>
                <p>{office.address}</p>
              </article>
            ))}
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
          <Link className="footer-brand" href="#top" aria-label="Sahil Multimedia home">
            Sahil Multimedia
          </Link>
          <p>Digital ideas, made real.</p>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <Link href="#services">Services</Link>
            <Link href="#about">About</Link>
            <Link href="#projects">Projects</Link>
            <Link href="#contact">Contact</Link>
          </nav>
          <Link className="back-to-top" href="#top">
            Back to top <ArrowUpRight size={14} aria-hidden="true" />
          </Link>
        </div>
        <div className="footer-social">
          <span>Follow us</span>
          <a href="https://www.facebook.com/Sahil-Multimedia-2198460217137462" target="_blank" rel="noreferrer">Facebook</a>
          <a href="https://twitter.com/sahilmultimedia" target="_blank" rel="noreferrer">Twitter</a>
          <a href="https://www.instagram.com/sahilmultimedia/" target="_blank" rel="noreferrer">Instagram</a>
          <a href="https://www.linkedin.com/in/sahilmultimedia-multimedia-765738181/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.youtube.com/channel/UCDl9IvTn7cFCvrhZqbn1-Cw?view_as=subscriber" target="_blank" rel="noreferrer">YouTube</a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Sahil Multimedia. All rights reserved.</span>
          <span>209, Infinity Business Park, Dombivli (East), Thane</span>
          <span>Made with care <span aria-hidden="true">✳</span></span>
        </div>
      </footer>
    </>
  );
}
