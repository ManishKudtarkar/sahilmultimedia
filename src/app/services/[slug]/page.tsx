import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Award,
  BadgeCheck,
  BarChart3,
  Check,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  Database,
  FileCheck2,
  Gauge,
  Globe,
  Layers,
  Lock,
  Megaphone,
  Scale,
  Search,
  ShieldCheck,
  Smartphone,
  Target,
  TrendingUp,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import PaperPlaneButton from "../../../components/ui/PaperPlaneButton";
import {
  getOtherServices,
  getServiceBySlug,
  services,
  type ServiceIconName,
} from "../../../data/services";

const iconMap: Record<ServiceIconName, LucideIcon> = {
  Code2,
  Search,
  Database,
  BadgeCheck,
  Globe,
  Smartphone,
  Gauge,
  ShieldCheck,
  TrendingUp,
  Target,
  BarChart3,
  Megaphone,
  Layers,
  Clock,
  Lock,
  Workflow,
  Award,
  FileCheck2,
  Scale,
  Compass,
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    return { title: "Service Not Found | SAHIL Multimedia" };
  }

  return {
    title: service.metaTitle,
    description: service.metaDescription,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const otherServices = getOtherServices(service.slug);
  const HeroIcon = iconMap[service.icon];

  return (
    <main className="inner-page service-detail-page">
      <section className="service-detail-hero page-gutter">
        <Link className="service-back-link" href="/services">
          <ArrowLeft size={15} aria-hidden="true" />
          All services
        </Link>

        <div className="service-hero-grid">
          <div className="service-hero-copy">
            <p className="eyebrow">{service.eyebrow}</p>
            <h1>
              {service.heroHeading} <em>{service.heroHighlight}</em>
            </h1>
            <p className="inner-lead">{service.heroLead}</p>
            <div className="service-hero-actions">
              <PaperPlaneButton
                className="button button-dark"
                href="/contact"
                sentLabel="Sent"
              >
                Start a project <ArrowRight size={16} aria-hidden="true" />
              </PaperPlaneButton>
              <a className="text-link" href="#why">
                Why {service.title.toLowerCase()}?{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          <aside className="service-hero-card" aria-label={`${service.title} highlights`}>
            <div className="service-hero-card-top">
              <span className="service-hero-icon" aria-hidden="true">
                <HeroIcon size={24} strokeWidth={1.7} />
              </span>
              <span className="service-hero-number">{service.number} / 04</span>
            </div>
            <p className="service-hero-card-title">{service.title}</p>
            <p className="service-hero-card-tags">{service.tags}</p>
            <ul className="service-hero-card-list">
              {service.benefits.slice(0, 3).map((benefit) => (
                <li key={benefit.title}>
                  <Check size={15} aria-hidden="true" />
                  <span>{benefit.title}</span>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <section className="service-why-section page-gutter" id="why">
        <div className="service-section-head">
          <div>
            <p className="eyebrow">{service.whyEyebrow}</p>
            <h2>
              {service.whyTitle} <em>{service.whyHighlight}</em>
            </h2>
          </div>
          <p>{service.whyLead}</p>
        </div>

        <div className="service-benefits-grid">
          {service.benefits.map((benefit) => {
            const Icon = iconMap[benefit.icon];
            return (
              <article className="service-benefit-card" key={benefit.title}>
                <span className="service-icon" aria-hidden="true">
                  <Icon size={20} strokeWidth={1.65} />
                </span>
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="service-deliverables-section page-gutter">
        <div className="service-section-head">
          <div>
            <p className="eyebrow">{service.deliverablesEyebrow}</p>
            <h2>{service.deliverablesTitle}</h2>
          </div>
        </div>

        <div className="service-deliverables-grid">
          {service.deliverables.map((item, index) => (
            <article className="service-deliverable-card" key={item.title}>
              <span className="service-number">0{index + 1}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-process-section page-gutter">
        <div className="service-section-head">
          <div>
            <p className="eyebrow">How we work</p>
            <h2>{service.processTitle}</h2>
          </div>
        </div>

        <div className="service-process-grid">
          {service.process.map((step) => (
            <article className="service-process-card" key={step.number}>
              <span className="service-process-number">{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="service-audience-section page-gutter">
        <div className="service-audience-card">
          <div>
            <p className="eyebrow">Who it’s for</p>
            <h2>{service.audienceTitle}</h2>
            <p>{service.audienceLead}</p>
          </div>
          <ul className="service-audience-list">
            {service.audience.map((item) => (
              <li key={item}>
                <Check size={15} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="service-faq-section page-gutter">
        <div className="service-section-head">
          <div>
            <p className="eyebrow">Common questions</p>
            <h2>Good to know before we start.</h2>
          </div>
        </div>

        <div className="service-faq-list">
          {service.faqs.map((faq) => (
            <details className="service-faq-item" key={faq.question}>
              <summary>
                <span>{faq.question}</span>
                <ChevronDown size={18} aria-hidden="true" />
              </summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="service-other-section page-gutter">
        <div className="service-section-head">
          <div>
            <p className="eyebrow">Explore more services</p>
            <h2>Bring the rest of your plan together.</h2>
          </div>
          <Link className="text-link" href="/services">
            See all services <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>

        <div className="service-other-grid">
          {otherServices.map((other) => {
            const Icon = iconMap[other.icon];
            return (
              <Link
                className="service-other-card"
                href={`/services/${other.slug}`}
                key={other.slug}
              >
                <div className="service-card-top">
                  <span className="service-icon" aria-hidden="true">
                    <Icon size={18} strokeWidth={1.65} />
                  </span>
                  <span className="service-number">{other.number}</span>
                </div>
                <h3>{other.title}</h3>
                <p>{other.summary}</p>
                <span className="service-card-cta">
                  Explore service <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">{service.ctaEyebrow}</p>
          <h2>
            {service.ctaTitle} <em>{service.ctaHighlight}</em>
          </h2>
          <p className="service-cta-copy">{service.ctaCopy}</p>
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
