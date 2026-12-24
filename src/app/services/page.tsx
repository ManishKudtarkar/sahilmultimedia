import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowUpRight,
  BadgeCheck,
  Code2,
  Database,
  Search,
  type LucideIcon,
} from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";
import { services, type ServiceIconName } from "../../data/services";

export const metadata: Metadata = {
  title: "Services | SAHIL Multimedia",
  description:
    "Explore web development, digital marketing, business software, and certification consulting from SAHIL Multimedia.",
};

const iconMap: Partial<Record<ServiceIconName, LucideIcon>> = {
  Code2,
  Search,
  Database,
  BadgeCheck,
};

export default function ServicesPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">What we do</p>
        <h1>
          Digital work that moves your business <em>forward.</em>
        </h1>
        <p className="inner-lead">
          From your first website to your next growth campaign, tap any service
          below to explore how it works and why it matters.
        </p>
      </section>

      <section className="services-section inner-section page-gutter">
        <div className="services-grid">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Code2;
            return (
              <Link
                className="service-card service-detail-card service-detail-link"
                href={`/services/${service.slug}`}
                key={service.slug}
              >
                <div className="service-card-top">
                  <span className="service-icon" aria-hidden="true">
                    <Icon size={20} strokeWidth={1.6} />
                  </span>
                  <span className="service-number">{service.number}</span>
                </div>
                <h2>{service.title}</h2>
                <p>{service.summary}</p>
                <p className="service-detail-copy">{service.detail}</p>
                <span className="service-card-cta">
                  Explore {service.title.toLowerCase()}{" "}
                  <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Your next move starts here</p>
          <h2>Tell us what you&apos;re working on.</h2>
        </div>
        <PaperPlaneButton
          className="button button-dark"
          href="/contact"
          sentLabel="Sent"
        >
          Let&apos;s talk <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
