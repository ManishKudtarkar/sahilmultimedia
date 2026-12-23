import type { Metadata } from "next";
import { ArrowUpRight, BriefcaseBusiness } from "lucide-react";
import PaperPlaneButton from "../../components/ui/PaperPlaneButton";

export const metadata: Metadata = {
  title: "Projects | SAHIL Multimedia",
  description:
    "A selection of businesses SAHIL Multimedia has supported across industries.",
};

const clients = [
  "Costa Power Industries Pvt. Ltd.",
  "Kalyani SwitchGears",
  "Ophais Electric India Pvt. Ltd.",
  "Garud & Associates",
  "Mil India",
  "Costa UPS Power",
];

export default function ProjectsPage() {
  return (
    <main className="inner-page">
      <section className="inner-hero page-gutter">
        <p className="eyebrow">Selected projects</p>
        <h1>Good work happens <em>together.</em></h1>
        <p className="inner-lead">
          We are proud to have supported organisations across industries with
          digital experiences and practical business solutions.
        </p>
      </section>

      <section className="projects-page-section section-pad page-gutter">
        <div className="section-topline">
          <div className="section-heading">
            <p className="eyebrow">Good company to keep</p>
            <h2>Some of the teams<br />we&apos;ve worked with.</h2>
          </div>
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

      <section className="page-cta page-gutter">
        <div>
          <p className="eyebrow">Your project could be next</p>
          <h2>Let&apos;s create something useful.</h2>
        </div>
        <PaperPlaneButton className="button button-dark" href="/contact" sentLabel="Sent">
          Start a conversation <ArrowUpRight size={16} aria-hidden="true" />
        </PaperPlaneButton>
      </section>
    </main>
  );
}
