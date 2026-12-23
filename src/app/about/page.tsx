import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";

export const metadata: Metadata = {
  title: "About | SAHIL Multimedia",
  description:
    "Meet SAHIL Multimedia, a digital partner helping businesses grow through strategy, design, and technology.",
};

const principles = [
  {
    number: "01",
    title: "People first",
    description:
      "Good digital work begins with understanding the people who use it and the teams who depend on it.",
  },
  {
    number: "02",
    title: "Useful by design",
    description:
      "We make considered choices that keep your digital tools clear, practical, and easy to use.",
  },
  {
    number: "03",
    title: "Progress together",
    description:
      "We work alongside you to turn business goals into steady, meaningful progress.",
  },
];

export default function AboutPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">About SAHIL Multimedia</p>
        <h1>A thoughtful partner for your next <em>big idea.</em></h1>
        <p className="inner-lead">
          We bring strategy, design, and technology together to help businesses
          make their next digital move with confidence.
        </p>
      </section>

      <section className="about-section about-page-section page-gutter">
        <div className="about-visual">
          <div className="about-visual-card">
            <span className="about-visual-mark" aria-hidden="true">
              <Image
                src="/images/sahil-logo-icon.png"
                alt=""
                width={92}
                height={76}
              />
            </span>
            <span className="eyebrow">A thoughtful digital partner</span>
            <p>People first.<br /><em>Progress always.</em></p>
            <span className="about-visual-caption">Strategy · Design · Technology</span>
          </div>
        </div>
        <div className="about-copy">
          <h2>Built around<br />your next <em>big idea.</em></h2>
          <p>
            We help businesses bring their ideas to life through web
            development, digital marketing, and practical technology.
          </p>
          <p>
            With more than 15 years of directors&apos; experience, we pair
            business-minded thinking with a clear, useful customer experience.
          </p>
          <Link className="text-link" href="/contact">
            Let&apos;s build something useful <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="principles-section section-pad page-gutter">
        <div className="section-topline">
          <div className="section-heading">
            <p className="eyebrow">How we work</p>
            <h2>Clear thinking.<br />Meaningful progress.</h2>
          </div>
        </div>
        <div className="principles-grid">
          {principles.map((principle) => (
            <article className="principle-card" key={principle.number}>
              <span className="service-number">{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Let&apos;s make progress</p>
          <h2>Have an idea you&apos;re ready to move on?</h2>
        </div>
        <PaperPlaneButton className="button button-dark" href="/contact" sentLabel="Sent">
          Get in touch <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
