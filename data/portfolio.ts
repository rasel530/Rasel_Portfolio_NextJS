/**
 * Single source of truth for every piece of content on the site.
 *
 * Presentation components read from here and never hard-code copy, so the
 * portfolio can be updated without touching section markup.
 *
 * Provenance of the facts below — nothing here is invented:
 *  - github.com/rasel530 (profile: name, company, location, bio, avatar)
 *  - github.com/rasel530/rasel530 (README: stack, selected work, experience)
 *  - Contact details and the work-history timeline were supplied/confirmed
 *    directly by Rasel Bepari.
 */

/* -------------------------------------------------------------------------- */
/* Types                                                                      */
/* -------------------------------------------------------------------------- */

export type IconName =
  | "layers"
  | "briefcase"
  | "globe"
  | "users"
  | "monitor"
  | "server"
  | "database"
  | "shield"
  | "search"
  | "map"
  | "hammer"
  | "check"
  | "rocket";

export interface SocialLink {
  /** Stable key, also used to pick the icon. */
  id: "github" | "linkedin" | "email";
  label: string;
  href: string;
}

export interface Highlight {
  id: string;
  icon: IconName;
  value: string;
  label: string;
}

export interface SkillGroup {
  id: string;
  icon: IconName;
  title: string;
  description: string;
  items: string[];
}

export interface CaseStudy {
  challenge: string;
  approach: string;
  solution: string;
}

export interface Project {
  id: string;
  name: string;
  /** Short category label shown above the project name. */
  category: string;
  /** The business problem / intended outcome. */
  description: string;
  /** What Rasel actually did on the project. */
  role: string;
  tags: string[];
  status: string;
  image: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** `true` when the asset is a real capture of the running product. */
    isRealCapture: boolean;
  };
  liveUrl?: string;
  /** Label for `liveUrl`. Defaults to "Live demo" in the card. */
  liveLabel?: string;
  sourceUrl?: string;
  caseStudy?: CaseStudy;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  department?: string;
  location?: string;
  period: string;
  current?: boolean;
  summary: string;
  highlights: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title: string;
}

export interface WorkStep {
  id: string;
  icon: IconName;
  step: string;
  title: string;
  description: string;
}

/* -------------------------------------------------------------------------- */
/* Profile                                                                    */
/* -------------------------------------------------------------------------- */

export const profile = {
  name: "Rasel Bepari",
  /** Used for the monogram and the portrait fallback. */
  initials: "RB",
  designation: "Senior Software Engineer",
  designationLong: "Senior Software Engineer & Full-Stack Web Developer",

  /** Hero supporting copy, adapted from the introduction Rasel wrote himself. */
  summary:
    "I build full-stack software that businesses depend on day to day — point-of-sale, e-commerce, and the administration platforms behind them. The bar is practical: totals that reconcile, stock that stays consistent across concurrent registers, and systems you can watch after they ship.",

  /** Published on github.com/rasel530, so it is safe to state as a fact. */
  experienceSince: 2012,
  availability: "Open to senior full-stack roles and consulting engagements.",

  /** Rotating hero descriptors. Each one names a real area of his work. */
  roles: [
    "point-of-sale platforms.",
    "e-commerce storefronts.",
    "administration systems.",
  ],

  location: "Dhaka, Bangladesh",

  /** Genuine avatar from Rasel's GitHub account — not a stock or AI portrait. */
  portrait: {
    src: "/images/rasel-bepari.jpg",
    alt: "Portrait of Rasel Bepari, Senior Software Engineer and Full-Stack Web Developer.",
    width: 460,
    height: 460,
  },
} as const;

/** Only verified, working URLs appear here. */
export const socialLinks: SocialLink[] = [
  { id: "github", label: "GitHub", href: "https://github.com/rasel530" },
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rasel-bepari-910b7265",
  },
  { id: "email", label: "Email", href: "mailto:raselbepari88@gmail.com" },
];

export const contact = {
  email: "raselbepari88@gmail.com",
  /** Local Bangladeshi format as supplied; international form for dialling. */
  phone: {
    display: "+880 1914 287530",
    href: "tel:+8801914287530",
  },
  location: "Dhaka, Bangladesh",
  heading: "Let's build something meaningful together.",
  intro:
    "Have a project in mind, a question, or just want to say hello? I'm happy to talk about full-stack engineering opportunities, consulting, collaborations, or business application projects.",
} as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export interface NavLink {
  id: string;
  label: string;
}

export const navLinks: NavLink[] = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "testimonials", label: "Testimonials" },
  { id: "contact", label: "Contact" },
];

/**
 * Section ids in page order.
 *
 * Declared at module scope so the array identity is stable — the scroll-spy
 * hook depends on it and would re-subscribe on every render otherwise.
 */
export const sectionIds: string[] = navLinks.map((link) => link.id);

/* -------------------------------------------------------------------------- */
/* Section 2 — Professional highlights                                        */
/* -------------------------------------------------------------------------- */

export const highlights: Highlight[] = [
  {
    id: "years",
    icon: "layers",
    value: "14+",
    label: "Years of Professional Experience",
  },
  { id: "projects", icon: "briefcase", value: "50+", label: "Projects Delivered" },
  { id: "domains", icon: "globe", value: "10+", label: "Business Domains" },
  { id: "leadership", icon: "users", value: "5+", label: "Team Leadership" },
];

/* -------------------------------------------------------------------------- */
/* Section 3 — About                                                          */
/* -------------------------------------------------------------------------- */

export const about = {
  eyebrow: "About Me",
  heading: "Turning ideas into dependable digital solutions.",
  paragraphs: [
    "I've been building for the web since 2012, and most of that work has been software a business runs on: point-of-sale terminals, e-commerce storefronts, and the administration platforms behind them. Today I work across two production stacks — PHP with Laravel, and TypeScript with React, Next.js and Node — taking projects end to end, from database schema and API design through to the interface.",
    "A large part of that job is getting the unglamorous details right. Financial and reporting logic is computed from stored sale-time figures so tax, revenue, cost and due amounts reconcile. Multi-branch and multi-tenant systems are role-based and auditable. Hardware like ESC/POS thermal printers, barcode scanners and label printers is treated as part of the web flow rather than an afterthought.",
    "Just as importantly, what ships is observable: structured logs, health checks, error tracking and rate limiting are part of the build, not a later phase. That's what makes a system one a business can depend on rather than merely launch.",
  ],
  points: [
    {
      id: "full-stack",
      title: "Full-Stack Delivery",
      description: "PHP/Laravel and TypeScript/Node, end to end.",
    },
    {
      id: "financial",
      title: "Financial & Reporting Logic",
      description: "Totals computed from stored facts so figures reconcile.",
    },
    {
      id: "multi-branch",
      title: "Multi-Branch & Role-Based Systems",
      description: "Multi-tenant data with RBAC and audit trails.",
    },
    {
      id: "hardware",
      title: "Hardware in the Web Flow",
      description: "Thermal printing, barcode scanning, label printing.",
    },
    {
      id: "production",
      title: "Production Reliability",
      description: "Logs, health checks, error tracking, rate limiting.",
    },
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Section 4 — Technical expertise                                            */
/* -------------------------------------------------------------------------- */

export const skillGroups: SkillGroup[] = [
  {
    id: "frontend",
    icon: "monitor",
    title: "Frontend Engineering",
    description: "Typed, accessible interfaces on the React and Blade stacks.",
    items: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "TypeScript",
      "React",
      "Next.js",
      "Tailwind CSS",
      "Alpine.js",
      "Blade",
    ],
  },
  {
    id: "backend",
    icon: "server",
    title: "Backend Engineering",
    description: "Application and API design across two production stacks.",
    items: [
      "PHP 8.2+",
      "Laravel 11 & 12",
      "Node.js",
      "Express 5",
      "REST APIs",
      "Laravel Sanctum",
      "JWT / NextAuth",
    ],
  },
  {
    id: "data",
    icon: "database",
    title: "Databases & Data",
    description: "Schema design and the reporting built on top of it.",
    items: [
      "PostgreSQL",
      "MySQL",
      "Redis",
      "Prisma ORM",
      "Schema design",
      "Query optimisation",
    ],
  },
  {
    id: "delivery",
    icon: "shield",
    title: "Engineering & Delivery",
    description: "Getting software safely into production and keeping it there.",
    items: [
      "Git & GitHub",
      "Docker",
      "Vite",
      "Testing & QA",
      "Deployment",
      "Production troubleshooting",
    ],
  },
];

/* -------------------------------------------------------------------------- */
/* Section 5 — Featured projects                                              */
/* -------------------------------------------------------------------------- */

export const projects: Project[] = [
  {
    id: "dstar-pos",
    name: "D Star POS",
    category: "Point-of-sale · Business operations",
    description:
      "A multi-branch cloud point-of-sale platform for restaurants and retail chains: catalog and branch inventory, checkout with shift-based cash-register control, purchases and suppliers, customer and supplier due, and barcode label printing. Reports such as profit & loss, tax and best-sellers are computed from stored sale-time figures so the numbers reconcile.",
    role: "End-to-end ownership — schema, API, interface, hardware integration and monitoring.",
    tags: ["Laravel 12", "Alpine.js 3", "Tailwind CSS v4", "PostgreSQL", "Vite"],
    status: "Active development",
    image: {
      src: "/images/projects/dstar-pos.jpg",
      alt: "D Star POS dashboard: branch sales summary, order and product counts, revenue panel and quick stats.",
      width: 1200,
      height: 750,
      isRealCapture: true,
    },
    sourceUrl: "https://github.com/rasel530/dstar-cloud-pos",
    caseStudy: {
      challenge:
        "Retail and restaurant chains need takings, stock and customer dues to agree across several branches and several cash registers working at the same time — the places where a business application usually starts to disagree with itself.",
      approach:
        "Model the domain around stored sale-time facts rather than recomputing from current prices, and treat the cash register as an explicit shift with its own controls. Keep branch and tenant boundaries in the data model itself, with role-based access on top.",
      solution:
        "A Laravel 12 application with branch and multi-tenant data, RBAC, purchases and suppliers, barcode label printing, and ESC/POS thermal receipts pushed through the web flow. Reporting is generated from persisted figures, and an in-app monitoring module covers health, error tracking and performance.",
    },
  },
  {
    id: "smart-technologies-b2c",
    name: "Smart Technologies B2C Website",
    category: "E-commerce · Retail storefront",
    description:
      "The live B2C e-commerce website for Smart Technologies (BD) Ltd., the group's ICT distribution business — a large multi-category catalogue spanning laptops, components, networking, surveillance, software and office equipment, with brand pages and category navigation across the full range.",
    role: "Design, development and maintenance of the storefront, alongside web and mail server administration for the group's sites.",
    tags: ["WordPress", "WooCommerce", "PHP", "MySQL"],
    status: "Live",
    image: {
      src: "/images/projects/smart-technologies.jpg",
      alt: "Smart Technologies B2C storefront homepage: category sidebar, product search, a HiFuture promotion banner and new-arrival listings.",
      width: 1200,
      height: 750,
      isRealCapture: true,
    },
    liveUrl: "https://smartbd.com/",
    liveLabel: "Visit site",
    caseStudy: {
      challenge:
        "A group-level ICT distributor sells across an unusually wide range — laptops, components, networking, surveillance, software and office equipment — and the storefront has to keep all of it navigable, current, and consistent with the brands it carries.",
      approach:
        "Organise the catalogue around clear top-level categories and per-brand pages so a buyer can narrow a large range quickly instead of searching blind, and treat the storefront as continuously maintained product rather than a one-off build.",
      solution:
        "The live B2C storefront for the group: category and brand navigation across the full ICT range, product listings and promotions, and ongoing design, development and maintenance — alongside the web and mail server administration behind the group's sites.",
    },
  },
  {
    id: "portfolio-platform",
    name: "Portfolio Platform",
    category: "Web platform · Portfolio",
    description:
      "This site: a single-page portfolio built as a statically rendered Next.js app. Eight sections in one scrolling page, a light and dark theme that persists without a flash of the wrong theme, and a contact form validated on the server that delivers by email. Layout, design tokens and components are hand-built on Tailwind CSS 4 rather than a UI kit.",
    role: "Sole developer — design, implementation, accessibility and verification.",
    tags: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    status: "In development",
    image: {
      src: "/images/projects/portfolio-platform.jpg",
      alt: "This portfolio site: hero section with the RASEL.DEV wordmark, headline, portrait and orbiting technology chips.",
      width: 1200,
      height: 750,
      isRealCapture: true,
    },
  },
  {
    id: "wc-bracket-predictor",
    name: "2026 WC Bracket Predictor",
    category: "Campaign app · Interactive",
    description:
      "A public World Cup 2026 prediction app built for a NETIS campaign: registration and login, group-stage picks, a knockout bracket builder, shareable predictions and a community leaderboard, with guidance in English and Bengali.",
    role: "Sole developer — application, authentication and deployment.",
    tags: ["TypeScript", "Next.js", "Vercel"],
    status: "Live",
    image: {
      src: "/images/projects/wc-bracket-predictor.jpg",
      alt: "Live NETIS World Cup 2026 predictor application showing its navigation and prediction prompt.",
      width: 1200,
      height: 750,
      isRealCapture: true,
    },
    sourceUrl: "https://github.com/rasel530/2026-WC-Bracket-Predictor",
    liveUrl: "https://2026-wc-bracket-predictor.vercel.app",
  },
];

/* -------------------------------------------------------------------------- */
/* Section 6 — Professional experience                                        */
/* -------------------------------------------------------------------------- */

/**
 * Work history supplied directly by Rasel Bepari, most recent first.
 * Employers, designations, departments, dates and locations are his own
 * records — none of it is inferred.
 */
export const experience: Experience[] = [
  {
    id: "smart-technologies-manager",
    role: "Website Design, Development & Monitoring Manager",
    company: "Smart Technologies (BD) Ltd.",
    department: "Media & Marketing",
    location:
      "Jahir Smart Tower, 205/1 & 205/1/A, West Kafrul, Begum Rokeya Sharani, Taltola, Dhaka-1207",
    period: "Oct 2023 — Present",
    current: true,
    summary:
      "Managing website design, development and monitoring across the group, covering the core sites and every sister concern.",
    highlights: [
      "Design, development and maintenance of static, dynamic and e-commerce websites.",
      "Design, development and maintenance of all sister-concern websites.",
      "Handling the mail server and the web server.",
      "E-commerce associate responsibilities alongside the core role.",
    ],
  },
  {
    id: "walton-digi-tech",
    role: "Website Monitoring Manager",
    company: "Walton Digi-Tech Industries Ltd.",
    department: "IT",
    location:
      "Plot-1088, Block-I, Sabrina Sobhan Road, P.O. Khilkhet, P.S. Vatara, Bashundhara R/A, Dhaka-1229",
    period: "Jan 2022 — Sep 2023",
    summary:
      "Led website design and development monitoring, with team lead and project management duties across e-commerce operations.",
    highlights: [
      "Monitored website design and development; team lead and project manager.",
      "Ran e-commerce operations.",
      "Coordinated across management, QC, UI/UX, SEO and content writing.",
    ],
  },
  {
    id: "smart-technologies-senior",
    role: "Senior Web Developer",
    company: "Smart Technologies (BD) Ltd.",
    department: "Software Development",
    location:
      "Jahir Smart Tower, 205/1 & 205/1/A, West Kafrul, Begum Rokeya Sharani, Taltola, Dhaka-1207",
    period: "Feb 2016 — Dec 2021",
    summary:
      "Website design, development and maintenance across the group and its sister concerns.",
    highlights: [
      "Design, development and maintenance of static, dynamic and e-commerce websites.",
      "Design, development and maintenance of all sister-concern websites.",
      "Handling the mail server and the web server.",
      "E-commerce associate responsibilities alongside the core role.",
    ],
  },
  {
    id: "my-company",
    role: "Web Design and Developer",
    company: "MY Company Limited",
    department: "Software Engineer",
    location: "House 37, Flat D1, Road 27, Block A, Banani, Dhaka-1213",
    period: "Nov 2014 — Jan 2016",
    summary:
      "Web application and website design and development, alongside graphic design.",
    highlights: [
      "Web application design and development.",
      "Website design and development.",
      "Graphic design.",
    ],
  },
  {
    id: "jence-bangladesh",
    role: "Web Application Engineer",
    company: "Jence Bangladesh",
    department: "Software",
    location: "12 Kolabagan, 1st Lane, Dhaka-1205",
    period: "Jan 2014 — Oct 2014",
    summary: "Web development and web design, alongside graphic design.",
    highlights: ["Web development and web design.", "Graphic design."],
  },
  {
    id: "annanovas-it",
    role: "Web Developer",
    company: "AnnaNovas IT",
    department: "Web Design & Development",
    location: "Flat B2, House 27, Road 9A, Dhanmondi, Dhaka-1209",
    period: "Mar 2012 — Dec 2012",
    summary: "Web design and development, and IT-related services.",
    highlights: ["Web design and development.", "IT-related services."],
  },
];

/* -------------------------------------------------------------------------- */
/* Section 7 — Testimonials (with an honest fallback)                         */
/* -------------------------------------------------------------------------- */

/**
 * Genuine feedback, confirmed by Rasel for publication. If this array is ever
 * emptied, the section automatically renders `howIWork` instead — see
 * components/sections/testimonials-section.tsx.
 */
export const testimonials: Testimonial[] = [
  {
    id: "ahamed-khan",
    quote:
      "Rasel is a talented developer with a strong work ethic. He delivered our project on time and exceeded expectations.",
    author: "Ahamed Khan",
    title: "CEO, D Star Trading",
  },
  {
    id: "shishir-rahman",
    quote:
      "His problem-solving skills and leadership are exceptional. A valuable team member.",
    author: "Shishir Rahman",
    title: "Product Manager, SmartBD",
  },
  {
    id: "fahim-ahmed",
    quote:
      "Always professional, reliable and committed to delivering high-quality work.",
    author: "Fahim Ahmed",
    title: "CTO, Business Solutions",
  },
];

/** Rendered in place of testimony when no testimonials are available. */
export const howIWork: WorkStep[] = [
  {
    id: "understand",
    icon: "search",
    step: "01",
    title: "Understand",
    description: "Clarify the requirements, the constraints and the business problem.",
  },
  {
    id: "plan",
    icon: "map",
    step: "02",
    title: "Plan",
    description: "Define scope, architecture and implementation priorities.",
  },
  {
    id: "build",
    icon: "hammer",
    step: "03",
    title: "Build",
    description: "Develop maintainable, well-structured software.",
  },
  {
    id: "verify",
    icon: "check",
    step: "04",
    title: "Verify",
    description: "Test critical functionality and resolve defects.",
  },
  {
    id: "deliver",
    icon: "rocket",
    step: "05",
    title: "Deliver",
    description: "Deploy, document and improve the solution.",
  },
];
