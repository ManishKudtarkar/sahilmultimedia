import { Resend } from "resend";

interface ContactPayload {
  name?: string;
  email?: string;
  phone?: string;
  company?: string;
  service?: string;
  message?: string;
  website?: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

export async function POST(request: Request) {
  let body: ContactPayload;

  try {
    body = (await request.json()) as ContactPayload;
  } catch {
    return Response.json(
      { ok: false, error: "Invalid request payload." },
      { status: 400 }
    );
  }

  // Quietly ignore obvious bot submissions via hidden honeypot field
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return Response.json({ ok: true, mode: "sent" });
  }

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim();
  const phone = (body.phone ?? "").trim();
  const company = (body.company ?? "").trim();
  const service = (body.service ?? "").trim();
  const message = (body.message ?? "").trim();

  if (name.length < 2) {
    return Response.json(
      { ok: false, error: "Please enter your name." },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email)) {
    return Response.json(
      { ok: false, error: "Please enter a valid email address." },
      { status: 400 }
    );
  }

  if (message.length < 10) {
    return Response.json(
      { ok: false, error: "Please tell us a little more about your project." },
      { status: 400 }
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return Response.json({ ok: true, mode: "mailto_fallback" });
  }

  const toEmail = process.env.CONTACT_TO_EMAIL || "sales@sahilmultimedia.com";
  const fromEmail =
    process.env.CONTACT_FROM_EMAIL || "SAHIL Multimedia <onboarding@resend.dev>";

  try {
    const resend = new Resend(apiKey);
    await resend.emails.send({
      from: fromEmail,
      to: [toEmail],
      replyTo: email,
      subject: `New enquiry from ${name}${service ? ` — ${service}` : ""}`,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        phone ? `Phone: ${phone}` : null,
        company ? `Company / Website: ${company}` : null,
        service ? `Service: ${service}` : null,
        "",
        "Message:",
        message,
      ]
        .filter((line) => line !== null)
        .join("\n"),
      html: `
        <div style="font-family: Arial, sans-serif; color: #211a2c; line-height: 1.6;">
          <h2 style="color: #4a168f; margin-bottom: 16px;">New website enquiry</h2>
          <p><strong>Name:</strong> ${escapeHtml(name)}</p>
          <p><strong>Email:</strong> ${escapeHtml(email)}</p>
          ${phone ? `<p><strong>Phone:</strong> ${escapeHtml(phone)}</p>` : ""}
          ${company ? `<p><strong>Company / Website:</strong> ${escapeHtml(company)}</p>` : ""}
          ${service ? `<p><strong>Service:</strong> ${escapeHtml(service)}</p>` : ""}
          <hr style="border: 0; border-top: 1px solid #e7e0ef; margin: 20px 0;" />
          <p style="white-space: pre-wrap;">${escapeHtml(message)}</p>
        </div>
      `,
    });

    return Response.json({ ok: true, mode: "sent" });
  } catch (error) {
    console.error("Contact email failed:", error);
    return Response.json(
      {
        ok: false,
        error:
          "We could not send your message right now. Please email us directly at sales@sahilmultimedia.com.",
      },
      { status: 500 }
    );
  }
}
