export type ServiceIconName =
  | "Code2"
  | "Search"
  | "Database"
  | "BadgeCheck"
  | "Globe"
  | "Smartphone"
  | "Gauge"
  | "ShieldCheck"
  | "TrendingUp"
  | "Target"
  | "BarChart3"
  | "Megaphone"
  | "Layers"
  | "Clock"
  | "Lock"
  | "Workflow"
  | "Award"
  | "FileCheck2"
  | "Scale"
  | "Compass";

export interface ServiceBenefit {
  icon: ServiceIconName;
  title: string;
  description: string;
}

export interface ServiceDeliverable {
  title: string;
  description: string;
}

export interface ServiceStep {
  number: string;
  title: string;
  description: string;
}

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface ServiceItem {
  slug: string;
  number: string;
  icon: ServiceIconName;
  title: string;
  homeTitle: string;
  tags: string;
  summary: string;
  detail: string;
  eyebrow: string;
  heroHeading: string;
  heroHighlight: string;
  heroLead: string;
  metaTitle: string;
  metaDescription: string;
  whyEyebrow: string;
  whyTitle: string;
  whyHighlight: string;
  whyLead: string;
  benefits: ServiceBenefit[];
  deliverablesEyebrow: string;
  deliverablesTitle: string;
  deliverables: ServiceDeliverable[];
  processTitle: string;
  process: ServiceStep[];
  audienceTitle: string;
  audienceLead: string;
  audience: string[];
  faqs: ServiceFaq[];
  ctaEyebrow: string;
  ctaTitle: string;
  ctaHighlight: string;
  ctaCopy: string;
}

export const services: ServiceItem[] = [
  {
    slug: "web-development",
    number: "01",
    icon: "Code2",
    title: "Web development",
    homeTitle: "Web design & development",
    tags: "Website design · Ecommerce · UX/UI",
    summary:
      "Thoughtful, user-friendly websites and ecommerce experiences, designed to work beautifully across devices.",
    detail:
      "From a clear first impression to a straightforward customer journey, we create digital experiences that support the way your business works.",
    eyebrow: "Service 01 · Web development",
    heroHeading: "Websites built to earn trust and win",
    heroHighlight: "enquiries.",
    heroLead:
      "Your website is often the very first conversation a customer has with your business. We design and build fast, mobile-ready websites and online stores that explain what you do clearly and make taking the next step effortless.",
    metaTitle: "Web Development | SAHIL Multimedia",
    metaDescription:
      "Discover why professional website development matters and explore custom websites, ecommerce, UX/UI, speed optimization, and ongoing support from SAHIL Multimedia.",
    whyEyebrow: "Why web development matters",
    whyTitle: "More than an online",
    whyHighlight: "brochure.",
    whyLead:
      "People search before they call, visit, or buy. A well-built website works around the clock to build credibility, answer questions clearly, and turn interested visitors into real business conversations.",
    benefits: [
      {
        icon: "Globe",
        title: "Strong first impression",
        description:
          "Modern, clean design shows visitors your business is dependable, established, and ready to serve them.",
      },
      {
        icon: "Smartphone",
        title: "Built for mobile first",
        description:
          "Most customers browse on their phones. Every layout adapts smoothly across phones, tablets, and desktops.",
      },
      {
        icon: "Gauge",
        title: "Fast load times & SEO basics",
        description:
          "Lightweight code, clean structure, and search-friendly headings help visitors stay longer and search engines index you properly.",
      },
      {
        icon: "ShieldCheck",
        title: "Secure & easy to grow",
        description:
          "From contact forms to full product catalogues, we build on dependable foundations that scale as your business expands.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Everything your website needs to perform.",
    deliverables: [
      {
        title: "Business & corporate websites",
        description:
          "Clear, structured websites that showcase your company profile, services, industries served, and enquiry options.",
      },
      {
        title: "Ecommerce & product catalogues",
        description:
          "Easy-to-browse product pages, category filters, enquiry carts, and checkout flows built for smooth buying.",
      },
      {
        title: "Responsive UI & UX design",
        description:
          "Thoughtful layouts, readable typography, and intuitive navigation so customers find answers in seconds.",
      },
      {
        title: "Website redesigns & upgrades",
        description:
          "Turn an outdated or slow website into a fresh, fast, mobile-friendly experience without losing your brand identity.",
      },
      {
        title: "Landing pages for campaigns",
        description:
          "Focused pages designed around a single offer or service to support your Google, social media, and email campaigns.",
      },
      {
        title: "Maintenance & updates",
        description:
          "Ongoing content updates, performance checks, backups, and technical support so your site stays dependable.",
      },
    ],
    processTitle: "How we take your website live.",
    process: [
      {
        number: "01",
        title: "Understand your goals",
        description:
          "We learn about your business, audience, services, and what action you want visitors to take.",
      },
      {
        number: "02",
        title: "Structure & design",
        description:
          "We map your sitemap, page hierarchy, and visual design so the message feels crisp and easy to follow.",
      },
      {
        number: "03",
        title: "Develop & test",
        description:
          "We build cleanly for speed, responsiveness, accessibility, forms, and search readiness across browsers.",
      },
      {
        number: "04",
        title: "Launch & support",
        description:
          "We handle deployment checks, walk your team through updates, and stay available as your needs evolve.",
      },
    ],
    audienceTitle: "Ideal for businesses ready to grow online.",
    audienceLead:
      "Whether you are launching your very first website or replacing one that no longer represents your work, we tailor the build to your goals.",
    audience: [
      "Manufacturers & industrial suppliers",
      "Growing B2B service providers",
      "Retail & ecommerce brands",
      "Consultancies & professional firms",
      "Startups launching a new product",
      "Companies redesigning an outdated site",
    ],
    faqs: [
      {
        question: "How long does it take to build a website?",
        answer:
          "A focused company website typically takes a few weeks once content and goals are finalised. Larger ecommerce catalogues or custom integrations take longer based on scope.",
      },
      {
        question: "Will my website work properly on mobile phones?",
        answer:
          "Yes. Every website we build is responsive and tested across mobile, tablet, and desktop screen sizes before launch.",
      },
      {
        question: "Can you redesign my existing website without starting from scratch?",
        answer:
          "Yes. We can keep your core brand messaging, improve the layout, speed, and mobile experience, and restructure pages so visitors enquire more easily.",
      },
    ],
    ctaEyebrow: "Ready for a better website?",
    ctaTitle: "Let’s build a website that works for",
    ctaHighlight: "you.",
    ctaCopy:
      "Share your business goals or current website link. We’ll suggest a clear, practical path forward.",
  },
  {
    slug: "digital-marketing",
    number: "02",
    icon: "Search",
    title: "SEO & digital marketing",
    homeTitle: "Digital marketing",
    tags: "SEO · Social media · Campaigns",
    summary:
      "Search engine optimisation and digital campaigns that help more of the right people find your business.",
    detail:
      "Build lasting visibility with practical search strategy, useful content, and campaigns aligned with your business goals.",
    eyebrow: "Service 02 · Digital marketing",
    heroHeading: "Get found by customers actively looking for",
    heroHighlight: "you.",
    heroLead:
      "Even a great website needs the right people to see it. We combine practical SEO, social media, and targeted campaigns to bring consistent, relevant attention to your business.",
    metaTitle: "SEO & Digital Marketing | SAHIL Multimedia",
    metaDescription:
      "Learn why SEO and digital marketing matter and explore search optimization, local visibility, social media, content, and campaign management from SAHIL Multimedia.",
    whyEyebrow: "Why digital marketing matters",
    whyTitle: "Visibility that compounds over",
    whyHighlight: "time.",
    whyLead:
      "Your buyers compare options on search engines and social platforms every day. Smart digital marketing puts your business in front of high-intent audiences when they are ready to decide.",
    benefits: [
      {
        icon: "TrendingUp",
        title: "Consistent organic reach",
        description:
          "Practical SEO improves how you show up for the exact services and products your customers search for.",
      },
      {
        icon: "Target",
        title: "Reach the right audience",
        description:
          "Targeted campaigns focus your budget on the locations, industries, and buyers that actually matter to you.",
      },
      {
        icon: "Megaphone",
        title: "Stronger brand recall",
        description:
          "Regular, useful content keeps your business recognizable across search, LinkedIn, Instagram, and email.",
      },
      {
        icon: "BarChart3",
        title: "Clear, practical tracking",
        description:
          "We monitor traffic, search rankings, and enquiry activity so you understand what is working and what to refine.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Focused channels working together.",
    deliverables: [
      {
        title: "On-page & technical SEO",
        description:
          "Keyword mapping, meta titles, clean page structure, speed improvements, and indexing fixes.",
      },
      {
        title: "Local SEO & Google presence",
        description:
          "Optimize how your business appears to nearby customers searching in Mumbai, Thane, and your service regions.",
      },
      {
        title: "Social media management",
        description:
          "Consistent, brand-aligned posts and creative direction that keep your channels active and credible.",
      },
      {
        title: "Paid search & ad campaigns",
        description:
          "Focused campaign setup, ad copy, and landing page alignment to generate qualified enquiries.",
      },
      {
        title: "Content planning & copywriting",
        description:
          "Helpful website copy, service pages, and updates written for real customers first and search engines second.",
      },
      {
        title: "Performance reporting",
        description:
          "Plain-language updates summarizing reach, visibility improvements, and recommended next actions.",
      },
    ],
    processTitle: "How we build steady digital growth.",
    process: [
      {
        number: "01",
        title: "Audit & benchmark",
        description:
          "We review your current website, search visibility, competitors, and audience search behaviour.",
      },
      {
        number: "02",
        title: "Prioritise the plan",
        description:
          "We pick the highest-impact keywords, channels, and content topics aligned with your commercial goals.",
      },
      {
        number: "03",
        title: "Execute consistently",
        description:
          "We optimize pages, publish content, and run campaigns with clear messaging and strong calls to action.",
      },
      {
        number: "04",
        title: "Review & refine",
        description:
          "We track enquiries and traffic patterns, keeping what performs and adjusting what can improve.",
      },
    ],
    audienceTitle: "Ideal for teams wanting steadier enquiries.",
    audienceLead:
      "Digital marketing works best for businesses looking to move beyond word-of-mouth alone and build a reliable online pipeline.",
    audience: [
      "Local businesses in Mumbai & Thane",
      "B2B manufacturers targeting pan-India buyers",
      "Service firms looking for qualified leads",
      "Ecommerce stores growing repeat traffic",
      "New brands building market awareness",
      "Teams launching a new website or offer",
    ],
    faqs: [
      {
        question: "How quickly does SEO show results?",
        answer:
          "SEO builds momentum over months rather than overnight. On-page fixes and local improvements often help first, while competitive search rankings strengthen steadily with consistent effort.",
      },
      {
        question: "Should we start with SEO, paid ads, or both?",
        answer:
          "Paid campaigns can bring immediate visibility for specific offers, while SEO lowers long-term acquisition effort by building lasting organic rankings. We help choose the right mix for your budget.",
      },
      {
        question: "Do you handle both strategy and day-to-day execution?",
        answer:
          "Yes. From keyword research and content updates to social media creatives and campaign monitoring, we stay hands-on alongside your team.",
      },
    ],
    ctaEyebrow: "Want more of the right visitors?",
    ctaTitle: "Let’s plan your next growth",
    ctaHighlight: "campaign.",
    ctaCopy:
      "Tell us who you want to reach and where you sell. We’ll recommend practical next steps.",
  },
  {
    slug: "business-software",
    number: "03",
    icon: "Database",
    title: "Business software",
    homeTitle: "Business software",
    tags: "Business tools · Integrations · Support",
    summary:
      "Practical database, accounting, inventory, and human resource software for day-to-day operations.",
    detail:
      "Make everyday work easier with fit-for-purpose tools that help your team manage information and keep operations moving.",
    eyebrow: "Service 03 · Business software",
    heroHeading: "Software that simplifies everyday",
    heroHighlight: "operations.",
    heroLead:
      "When spreadsheets, paper registers, and disconnected tools slow your team down, the right software brings clarity back. We help businesses adopt practical tools for databases, accounting, inventory, and HR.",
    metaTitle: "Business Software | SAHIL Multimedia",
    metaDescription:
      "Discover why tailored business software matters and explore database, accounting, inventory, HR tools, integrations, and support from SAHIL Multimedia.",
    whyEyebrow: "Why business software matters",
    whyTitle: "Less manual work, better",
    whyHighlight: "control.",
    whyLead:
      "Growing teams lose hours re-entering data, chasing stock numbers, and reconciling records. Structured business software organizes information in one place so decisions stay accurate and fast.",
    benefits: [
      {
        icon: "Clock",
        title: "Save hours on routine tasks",
        description:
          "Automate repetitive billing, stock tracking, and record updates so your staff can focus on higher-value work.",
      },
      {
        icon: "Layers",
        title: "One reliable source of data",
        description:
          "Keep customer, inventory, accounts, and employee information organized instead of scattered across files.",
      },
      {
        icon: "Workflow",
        title: "Fewer human errors",
        description:
          "Structured entries and validation prevent costly mismatches in invoices, orders, and stock counts.",
      },
      {
        icon: "Lock",
        title: "Better visibility & control",
        description:
          "Clear role access and instant summaries help management stay informed about daily performance.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Fit-for-purpose tools for real workflows.",
    deliverables: [
      {
        title: "Database management tools",
        description:
          "Organize clients, vendors, leads, and operational records with fast search and clean reporting.",
      },
      {
        title: "Accounting & billing software",
        description:
          "Keep invoicing, ledgers, receivables, and tax-ready records accurate and easy to review.",
      },
      {
        title: "Inventory & stock tracking",
        description:
          "Monitor inward/outward movement, low-stock alerts, suppliers, and warehouse quantities in real time.",
      },
      {
        title: "Human resource (HR) software",
        description:
          "Manage employee profiles, attendance, leave records, and payroll workflows smoothly.",
      },
      {
        title: "Custom integrations & setup",
        description:
          "Connect your tools and migrate existing spreadsheet data cleanly without disrupting daily work.",
      },
      {
        title: "Training & ongoing support",
        description:
          "Hands-on onboarding so your team adopts the software comfortably, backed by responsive support.",
      },
    ],
    processTitle: "How we implement business software smoothly.",
    process: [
      {
        number: "01",
        title: "Map current workflows",
        description:
          "We listen to how your team actually works today and identify bottlenecks worth simplifying.",
      },
      {
        number: "02",
        title: "Select & configure",
        description:
          "We recommend and set up the right modules, fields, roles, and reports for your operations.",
      },
      {
        number: "03",
        title: "Migrate & train",
        description:
          "We help bring existing records across carefully and walk your staff through everyday usage.",
      },
      {
        number: "04",
        title: "Support & scale",
        description:
          "We stay available for questions, adjustments, and new modules as your team grows.",
      },
    ],
    audienceTitle: "Ideal for growing teams outgrowing spreadsheets.",
    audienceLead:
      "If tracking orders, accounts, or staff records feels harder every month, organized software makes daily operations calmer and faster.",
    audience: [
      "Trading & distribution businesses",
      "Manufacturing & fabrication units",
      "Offices managing multi-step invoicing",
      "Businesses tracking multi-item inventory",
      "Teams formalising attendance & HR",
      "Owners needing clearer daily reports",
    ],
    faqs: [
      {
        question: "Can we move our existing Excel data into the software?",
        answer:
          "Yes. We help clean, structure, and import your existing spreadsheets so you don't have to re-type historical records manually.",
      },
      {
        question: "Will you train our staff to use it?",
        answer:
          "Yes. Practical team onboarding is part of every rollout so everyone feels confident using the system day to day.",
      },
      {
        question: "Can we start with one module and add more later?",
        answer:
          "Absolutely. Many businesses begin with inventory or accounting first, then expand into HR or custom reporting as their needs grow.",
      },
    ],
    ctaEyebrow: "Ready to streamline your workflow?",
    ctaTitle: "Let’s simplify how your team",
    ctaHighlight: "works.",
    ctaCopy:
      "Tell us which daily process feels most time-consuming. We’ll help you pick a practical software approach.",
  },
  {
    slug: "certification-consulting",
    number: "04",
    icon: "BadgeCheck",
    title: "ISO & trademark consulting",
    homeTitle: "Certification consulting",
    tags: "ISO · Quality systems · Consulting",
    summary:
      "Guidance for ISO and product certification, trademarks, copyrights, patents, and designs.",
    detail:
      "Get informed support through certification and intellectual-property processes, with clear next steps along the way.",
    eyebrow: "Service 04 · Certification & IP consulting",
    heroHeading: "Clear guidance for compliance and brand",
    heroHighlight: "protection.",
    heroLead:
      "Certifications and intellectual property filings don’t have to feel overwhelming. We guide businesses step by step through ISO certification, product standards, trademarks, copyrights, patents, and design registrations.",
    metaTitle: "ISO & Trademark Consulting | SAHIL Multimedia",
    metaDescription:
      "Understand why ISO certification and trademark protection matter and get step-by-step guidance for ISO, product certification, trademarks, copyrights, patents, and designs.",
    whyEyebrow: "Why certification & IP matter",
    whyTitle: "Credibility you can prove and",
    whyHighlight: "protect.",
    whyLead:
      "Formal certifications help you qualify for larger clients and tenders, while trademark and IP registrations safeguard the brand name, logo, and original work you invest in building.",
    benefits: [
      {
        icon: "Award",
        title: "Win trust with larger buyers",
        description:
          "Recognized quality certifications demonstrate reliability and help meet corporate and institutional supplier standards.",
      },
      {
        icon: "ShieldCheck",
        title: "Protect your brand identity",
        description:
          "Trademark and IP filings help protect your business name, logo, products, and original creative work from misuse.",
      },
      {
        icon: "FileCheck2",
        title: "Smoother documentation",
        description:
          "Guided preparation reduces back-and-forth errors, missing paperwork, and avoidable application delays.",
      },
      {
        icon: "Compass",
        title: "Clear next steps throughout",
        description:
          "We explain requirements in plain language so you always know what stage your process is in.",
      },
    ],
    deliverablesEyebrow: "What’s included",
    deliverablesTitle: "Support across certification & IP essentials.",
    deliverables: [
      {
        title: "ISO certification consulting",
        description:
          "Practical guidance through readiness checks, documentation structure, and certification coordination.",
      },
      {
        title: "Product certification support",
        description:
          "Structured assistance preparing technical documents and understanding applicable product compliance pathways.",
      },
      {
        title: "Trademark registration",
        description:
          "Help safeguarding your brand name, logo, and tagline with properly prepared class selection and filings.",
      },
      {
        title: "Copyright filings",
        description:
          "Guidance for protecting original content, artwork, brand assets, publications, and creative materials.",
      },
      {
        title: "Patent & design consulting",
        description:
          "Informed direction for businesses looking to document and protect unique inventions or product designs.",
      },
      {
        title: "Quality system documentation",
        description:
          "Clear process templates and internal checklists that make audits and renewals easier to manage.",
      },
    ],
    processTitle: "How we guide your certification journey.",
    process: [
      {
        number: "01",
        title: "Initial review",
        description:
          "We discuss your business activities, target clients, and which certification or IP filing fits best.",
      },
      {
        number: "02",
        title: "Document preparation",
        description:
          "We help organize the required records, forms, class details, and supporting evidence accurately.",
      },
      {
        number: "03",
        title: "Submission & coordination",
        description:
          "We guide you through filing milestones, review stages, or audit readiness with clear timelines.",
      },
      {
        number: "04",
        title: "Ongoing guidance",
        description:
          "We help you stay prepared for follow-up queries, renewals, or additional registrations as you grow.",
      },
    ],
    audienceTitle: "Ideal for businesses strengthening trust & brand value.",
    audienceLead:
      "Whether you are preparing to bid for enterprise clients or securing your brand name before scaling, proper compliance pays off long term.",
    audience: [
      "Manufacturers & exporters",
      "Suppliers bidding for corporate tenders",
      "New brands securing their name & logo",
      "Product companies protecting designs",
      "Agencies & creators protecting original work",
      "Growing SMEs formalising quality systems",
    ],
    faqs: [
      {
        question: "Do I need to know which ISO standard or trademark class applies first?",
        answer:
          "No. Start by telling us what your business makes or offers—we’ll help clarify which standard, certification, or filing class fits your situation.",
      },
      {
        question: "Can we apply for trademark protection and ISO consulting together?",
        answer:
          "Yes. Many businesses bundle brand protection and quality certification planning so both move forward smoothly under one team.",
      },
      {
        question: "Will you explain the paperwork in simple terms?",
        answer:
          "Always. We break every requirement into clear checklists and practical steps so your team can complete each stage without confusion.",
      },
    ],
    ctaEyebrow: "Need clarity on compliance or IP?",
    ctaTitle: "Let’s map your certification",
    ctaHighlight: "steps.",
    ctaCopy:
      "Reach out with the certification or trademark you have in mind. We’ll guide you clearly from day one.",
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return services.find((service) => service.slug === slug);
}

export function getOtherServices(slug: string): ServiceItem[] {
  return services.filter((service) => service.slug !== slug);
}
