import type { Metadata } from "next";
import Link from "next/link";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Database,
  Search,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Services | SAHIL Multimedia",
  description:
    "Explore web development, digital marketing, business software, and certification consulting from SAHIL Multimedia.",
};

const services = [
  {
    icon: Code2,
    title: "Web development",
    description:
      "Thoughtful, user-friendly websites and ecommerce experiences, designed to work beautifully across devices.",
    detail:
      "From a clear first impression to a straightforward customer journey, we create digital experiences that support the way your business works.",
  },
  {
    icon: Search,
    title: "SEO & digital marketing",
    description:
      "Search engine optimisation and digital campaigns that help more of the right people find your business.",
    detail:
      "Build lasting visibility with practical search strategy, useful content, and campaigns aligned with your business goals.",
  },
  {
    icon: Database,
    title: "Business software",
    description:
      "Practical database, accounting, inventory, and human resource software for day-to-day operations.",
    detail:
      "Make everyday work easier with fit-for-purpose tools that help your team manage information and keep operations moving.",
  },
  {
    icon: BadgeCheck,
    title: "ISO & trademark consulting",
    description:
      "Guidance for ISO and product certification, trademarks, copyrights, patents, and designs.",
    detail:
      "Get informed support through certification and intellectual-property processes, with clear next steps along the way.",
  },
];

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">What we do</p>
        <h1>Digital work that moves your business <em>forward.</em></h1>
        <p className="inner-lead">
          From your first website to your next growth campaign, bring the right
          digital pieces together with one thoughtful team.
        </p>
      </section>

      <section className="services-section inner-section page-gutter">
        <div className="services-grid">
          {services.map(({ icon: Icon, title, description, detail }, index) => (
            <article className="service-card service-detail-card" key={title}>
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <span className="service-number">0{index + 1}</span>
              </div>
              <h2>{title}</h2>
              <p>{description}</p>
              <p className="service-detail-copy">{detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Your next move starts here</p>
          <h2>Tell us what you&apos;re working on.</h2>
        </div>
        <PaperPlaneButton className="button button-dark" href="/contact" sentLabel="Sent">
          Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
