"use client";

import { ArrowUpRight, CheckCircle2, Send } from "lucide-react";
import type { FormEvent } from "react";
import { useState } from "react";
import { services } from "../../data/services";
import PaperPlaneButton from "../ui/PaperPlaneButton";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface FormValues {
  name: string;
  email: string;
  phone: string;
  service: string;
  company: string;
  message: string;
  website: string;
}

type FieldErrors = Partial<Record<"name" | "email" | "message", string>>;

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  service: "Web development",
  company: "",
  message: "",
  website: "",
};

function buildMailtoUrl(values: FormValues): string {
  const subject = `Project enquiry from ${values.name}${
    values.service ? ` — ${values.service}` : ""
  }`;
  const body = [
    `Name: ${values.name}`,
    `Email: ${values.email}`,
    values.phone ? `Phone: ${values.phone}` : null,
    values.company ? `Company / Website: ${values.company}` : null,
    values.service ? `Service: ${values.service}` : null,
    "",
    values.message,
  ]
    .filter((line) => line !== null)
    .join("\n");

  return `mailto:sales@sahilmultimedia.com?subject=${encodeURIComponent(
    subject
  )}&body=${encodeURIComponent(body)}`;
}

export default function ContactForm() {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [resultMode, setResultMode] = useState<"sent" | "mailto_fallback" | null>(
    null
  );
  const [mailtoHref, setMailtoHref] = useState<string | null>(null);

  function validate(): boolean {
    const nextErrors: FieldErrors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }

    if (!EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (values.message.trim().length < 10) {
      nextErrors.message = "Please share a brief note (at least 10 characters).";
    }

    setErrors(nextErrors);
    setSubmitError(null);
    return Object.keys(nextErrors).length === 0;
  }

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key in errors) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (resultMode) {
      setResultMode(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate() || submitting) return;

    setSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: "sent" | "mailto_fallback";
        error?: string;
      };

      if (!response.ok || !data.ok) {
        setSubmitError(
          data.error || "Something went wrong. Please email sales@sahilmultimedia.com."
        );
        return;
      }

      if (data.mode === "mailto_fallback") {
        setMailtoHref(buildMailtoUrl(values));
        setResultMode("mailto_fallback");
      } else {
        setResultMode("sent");
        setValues(initialValues);
      }
    } catch {
      setSubmitError(
        "Could not reach the server. Please email sales@sahilmultimedia.com directly."
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="contact-form-card">
      <div className="contact-form-head">
        <p className="eyebrow">Send a message</p>
        <h2>Tell us about your project.</h2>
        <p>Fill in a few quick details and we’ll come back with a clear next step.</p>
      </div>

      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        {/* Honeypot anti-spam field */}
        <div className="contact-honeypot" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.website}
            onChange={(e) => updateField("website", e.target.value)}
          />
        </div>

        <div className="contact-field-grid">
          <div className="contact-field">
            <label htmlFor="contact-name">
              Full name <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              placeholder="Your name"
              autoComplete="name"
              value={values.name}
              onChange={(e) => updateField("name", e.target.value)}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "contact-name-error" : undefined}
              required
            />
            {errors.name && (
              <span className="contact-error" id="contact-name-error" role="alert">
                {errors.name}
              </span>
            )}
          </div>

          <div className="contact-field">
            <label htmlFor="contact-email">
              Email address <span aria-hidden="true">*</span>
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              placeholder="you@company.com"
              autoComplete="email"
              value={values.email}
              onChange={(e) => updateField("email", e.target.value)}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "contact-email-error" : undefined}
              required
            />
            {errors.email && (
              <span className="contact-error" id="contact-email-error" role="alert">
                {errors.email}
              </span>
            )}
          </div>
        </div>

        <div className="contact-field-grid">
          <div className="contact-field">
            <label htmlFor="contact-phone">Phone number</label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              placeholder="+91 98XXX XXXXX"
              autoComplete="tel"
              value={values.phone}
              onChange={(e) => updateField("phone", e.target.value)}
            />
          </div>

          <div className="contact-field">
            <label htmlFor="contact-service">Service needed</label>
            <select
              id="contact-service"
              name="service"
              value={values.service}
              onChange={(e) => updateField("service", e.target.value)}
            >
              {services.map((service) => (
                <option value={service.title} key={service.slug}>
                  {service.title}
                </option>
              ))}
              <option value="General enquiry">Something else / General enquiry</option>
            </select>
          </div>
        </div>

        <div className="contact-field">
          <label htmlFor="contact-company">Company or website</label>
          <input
            id="contact-company"
            name="company"
            type="text"
            placeholder="Optional — company name or existing URL"
            value={values.company}
            onChange={(e) => updateField("company", e.target.value)}
          />
        </div>

        <div className="contact-field">
          <label htmlFor="contact-message">
            Project details <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            placeholder="Tell us what you're looking to build, improve, or solve..."
            value={values.message}
            onChange={(e) => updateField("message", e.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            required
          />
          {errors.message && (
            <span className="contact-error" id="contact-message-error" role="alert">
              {errors.message}
            </span>
          )}
        </div>

        {submitError && (
          <p className="contact-status contact-status-error" role="alert">
            {submitError}
          </p>
        )}

        {resultMode === "sent" && (
          <div className="contact-status contact-status-success" role="status">
            <CheckCircle2 size={18} aria-hidden="true" />
            <span>
              Thank you! Your message has been sent to our team. We&apos;ll get back
              to you shortly.
            </span>
          </div>
        )}

        {resultMode === "mailto_fallback" && mailtoHref && (
          <div className="contact-status contact-status-success" role="status">
            <CheckCircle2 size={18} aria-hidden="true" />
            <div>
              <p>
                Your enquiry details are ready. Direct email sending isn&apos;t
                configured on this preview server yet — click below to send via your
                email app.
              </p>
              <a className="contact-mailto-link" href={mailtoHref}>
                Open in email app <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        <div className="contact-form-actions">
          <PaperPlaneButton
            type="submit"
            className="button button-dark"
            disabled={submitting}
            shouldAnimate={validate}
            sentLabel="Sent"
          >
            {submitting ? "Sending..." : "Send message"}{" "}
            <Send size={15} aria-hidden="true" />
          </PaperPlaneButton>
          <span className="contact-form-note">
            Or email{" "}
            <a href="mailto:sales@sahilmultimedia.com">sales@sahilmultimedia.com</a>
          </span>
        </div>
      </form>
    </div>
  );
}
