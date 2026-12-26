import referenceLetterPdf from '../../documents/ref_letter.pdf';
import { siteConfig } from '../siteConfig';

export const portfolioData = {
  // Visibility toggles live in src/siteConfig.js
  ...siteConfig,

  personal: {
    name: "Elgun Ezmemmedov",
    title: "Frontend Engineer",
    subtitle: "Sakarya University Alumnus",
    tagline: "5+ years building booking and payment systems with React and Next.js. Now growing into full-stack with Node.js and NestJS.",
    avatar: "/avatarr.jpeg",
    location: "Baku, Azerbaijan",
    documents: {
      resume: { href: "/Elgun_Ezmemmedov_CV.pdf", fileName: "Elgun_Ezmemmedov_CV.pdf" },
      referenceLetter: { href: referenceLetterPdf, fileName: "Elgun_Ezmemmedov_Reference_Letter.pdf" },
      referenceNote: "Reference letter available on request"
    },
    aboutParagraphs: [
      "I'm a frontend engineer with 5+ years of experience building production web apps with React, Next.js and TypeScript.",
      "For over four years, I worked remotely for Airport Pickups London (aplcars.com), an international airport-transfer platform, where I grew from Junior Next.js Developer to Frontend Engineer. I owned the booking and payment flows, from quote search to checkout with Stripe, PayPal and American Express.",
      "Some things I'm proud of: a Manage Booking widget that now runs on 7 company websites, live flight tracking that keeps drivers and passengers in sync during delays, raising desktop Lighthouse scores from 77 to 90+, and MCP integrations that let Claude, ChatGPT and Gemini fetch real transfer quotes.",
      "I care about the people using what I build. A one-hour time zone bug in pickup times taught me that small mistakes have real costs, so I test real-world cases, not just the happy path.",
      "I'm now growing my full-stack skills with Node.js, NestJS, PostgreSQL and AWS. I'm based in Baku (UTC+4), open to remote roles and flexible with time zones."
    ],
    stats: [
      { label: "Years of experience", value: "5+" },
      { label: "Websites built", value: "10+" },
      { label: "Core Stacks", value: "React, Next.js, TypeScript, Redux" }
    ],
    social: {
      github: "https://github.com/bbaymistery",
      linkedin: "https://www.linkedin.com/in/elgun-ezmemmedov-1628a51b4/",
      email: "elgun.ezmemmedov@gmail.com",
      whatsapp: "https://wa.me/994506330135",
      whatsappDisplay: "+994 50 633 01 35",
      telegram: "https://t.me/baymistery",
      telegramDisplay: "@baymistery"
    }
  },

  experiences: [
    {
      period: "04/2024 — 09/2026",
      role: "Frontend Engineer",
      company: "Airport Pickups London",
      location: "London (Remote)",
      companyUrl: "https://aplcars.com",
      description: "Promoted from Junior Next.js Developer. Owned the booking and payment flows of an international airport-transfer platform (aplcars.com), from quote search to checkout, and built and maintained 9 company websites.",
      bullets: [
        "Owned the end-to-end 5-step booking funnel in Next.js, TypeScript and Redux Toolkit: quote search, vehicle results, transfer details, payment and confirmation. Server-rendered steps from URL parameters so pages load ready and survive a refresh, and guarded the flow against lost or duplicate bookings by warning users before leaving mid-booking and blocking back navigation after confirmation.",
        "Set up funnel tracking for every booking step with backend session tokens, including tab closes via keepalive requests; the data showed customers dropping off at the PayPal step, traced to the PayPal pop-up not closing on certain iOS versions. After the fix, no further payment failures were reported.",
        "Expanded checkout to 3 payment providers by adding PayPal and American Express to Stripe; protected checkout from outdated prices by re-fetching the quote before payment and blocking pickup times already in the past; fixed undelivered booking-confirmation emails.",
        "Designed the frontend to survive API outages with CDN and local configuration fallbacks, and added centralized client-side error logging covering payment failures.",
        "Proposed and built a single Manage Booking widget for 7 company websites instead of 7 separate implementations: agreed with the backend team on shared vehicle IDs and one common design, with per-site behavior driven by a config the backend injects for each domain. Customers view, edit, pay for and cancel bookings themselves, with live re-quoting, Stripe surcharge payments and 24-hour amendment rules.",
        "Implemented live flight tracking that recalculates pickup times from actual and estimated landing data in the arrival airport's timezone; built as reusable custom hooks and reused inside the Manage Booking widget.",
        "Led front-end delivery of a secure B2B agency portal with authentication and data-heavy tables that update in near real time, using list virtualization (react-window) to keep large datasets smooth to scroll.",
        "Raised desktop Lighthouse scores from 77 to 90+, mainly by removing unused CSS and JavaScript and inlining critical CSS, plus code splitting, lazy loading, deferring live chat and extra language data until the first user interaction, HTTP caching (Cache-Control, CDN), SSR/SSG/ISR and React Server Components.",
        "Built the multilingual SEO setup for 7 languages, including right-to-left Arabic (hreflang, canonical URLs, JSON-LD structured data), preserved about 1,700 legacy URLs with 301 redirects, and implemented GEO for AI-driven search.",
        "Built MCP integrations connecting 3 LLMs (Claude, ChatGPT, Gemini) to booking workflows for real-time customer support.",
        "Built reusable components from Figma designs (Tailwind CSS, SCSS), wrote Jest, Playwright and Cypress tests and shipped via CI/CD."
      ],
      technologies: [
        "Next.js",
        "React",
        "TypeScript",
        "SSR / SSG / ISR / RSC",
        "Redux Toolkit",
        "Zustand",
        "Stripe",
        "PayPal",
        "American Express",
        "REST APIs",
        "Technical SEO / GEO",
        "Core Web Vitals",
        "react-window",
        "MCP (Model Context Protocol)",
        "LLM Integration",
        "Tailwind CSS",
        "Sass / SCSS",
        "Figma",
        "Jest",
        "Playwright",
        "Cypress",
        "CI/CD",
        "Vercel",
        "Netlify"
      ]
    },
    {
      period: "04/2022 — 03/2024",
      role: "Junior Next.js Developer",
      company: "Airport Pickups London",
      location: "London (Remote)",
      companyUrl: "https://aplcars.com",
      description: "Joined as a junior developer and built the booking flow, Stripe checkout and passenger forms on the company's Next.js websites.",
      bullets: [
        "Independently designed and built the UI of one of the company's websites, from layout to responsive, mobile-first components (React, Next.js, SCSS).",
        "Implemented Stripe payments in the booking checkout and built multi-step passenger-detail forms with client-side validation, reducing incomplete and incorrect booking data.",
        "Fixed a booking-state bug in Redux: when customers went back and changed the date, new quotes were re-sorted by price and their selected vehicle silently switched to a different car. After the fix, the chosen vehicle stays the same after a re-quote.",
        "Fixed a critical timezone bug on one of the company's websites: booking times were handled in the browser's local time instead of London time, so customers abroad saw shifted dates; refactored date handling to always use Europe/London.",
        "Refactored an inherited Redux store: memoized selectors (createSelector) to cut excessive re-renders, computed totals in selectors instead of storing them, persisted booking state in sessionStorage so it survives page reloads, and managed the site-wide currency selection; integrated REST APIs from Node.js services with Redux Thunk.",
        "Fixed cross-browser and iOS-specific bugs; wrote Jest tests and took part in code reviews."
      ],
      technologies: [
        "React",
        "Next.js",
        "JavaScript",
        "Sass / SCSS",
        "Redux",
        "Redux Thunk",
        "Stripe",
        "REST APIs",
        "Node.js",
        "Form Validation",
        "Responsive / Mobile-first",
        "Jest",
        "Code Review"
      ]
    },
    {
      period: "04/2021 — 11/2021",
      role: "Junior React Developer",
      company: "Deirvlon Technologies",
      location: "Baku",
      companyUrl: "https://deirvlon.com/",
      description: "Deirvlon Technologies delivers custom software solutions, saving business time and money by ensuring a perfect fit for enterprise needs.",
      bullets: [
        "Built the frontend of an e-commerce application with React, TypeScript and Redux, translating Figma designs into pixel-perfect, responsive interfaces.",
        "Built product listing pages with filtering, sorting and search, and a shopping cart managed in Redux (add, remove and update quantities).",
        "Improved page load speed with lazy loading of images and components, with a focus on Core Web Vitals.",
        "Integrated REST and GraphQL APIs for real-time product data and a secure checkout flow, and wrote tests with Jest and React Testing Library.",
        "Took part in Agile/Scrum ceremonies and backlog refinement, and reviewed teammates' code to keep quality consistent."
      ],
      technologies: [
        "React",
        "TypeScript",
        "Redux",
        "Figma",
        "Core Web Vitals",
        "REST APIs",
        "GraphQL",
        "Jest",
        "React Testing Library",
        "Git",
        "Agile / Scrum"
      ]
    }
  ],

  websites: [
    {
      name: "airport-pickups-london.com",
      description: "Main booking platform: booking funnel, checkout and Manage Booking",
      url: "https://www.airport-pickups-london.com/"
    },
    {
      name: "heathrow-gatwick-transfers.com",
      description: "I designed and built the full UI myself",
      url: "https://heathrow-gatwick-transfers.com/"
    },
    {
      name: "ai.airport-pickups-london.com",
      description: "AI assistant with MCP integrations for Claude, ChatGPT and Gemini",
      url: "https://ai.airport-pickups-london.com/"
    },
    {
      name: "apltransfers.com",
      description: "Multi-currency, multi-language booking site",
      url: "https://www.apltransfers.com/"
    },
    {
      name: "churchilltransfers.com",
      description: "Booking site built on the shared platform",
      url: "https://www.churchilltransfers.com/"
    },
    {
      name: "london-heathrow.taxi",
      description: "Booking site built on the shared platform",
      url: "https://www.london-heathrow.taxi/"
    },
    {
      name: "agency.airport-pickups-london.com",
      description: "B2B agency portal (login required)",
      url: "https://agency.airport-pickups-london.com/"
    },
    {
      name: "agency.apltransfers.com",
      description: "B2B agency portal for the Turkish market (login required)",
      url: "https://agency.apltransfers.com/"
    }
  ],

  projects: [
    {
      title: "Flipkart Clone — Full-Stack E-Commerce Enterprise Platform",
      stackType: "MERN Stack",
      subtitle: "Enterprise E-Commerce Ecosystem",
      githubUrl: "https://github.com/bbaymistery/mernprojects_/tree/main/2_flipcard",
      description: "A production-grade, full-stack e-commerce enterprise ecosystem built with Node.js, Express, MongoDB, React 18, and Redux Toolkit. Features multi-tier recursive category tree management, multi-image product uploading, custom admin page layout builders, atomic shopping cart synchronization, 4-step guided checkout, and real-time order tracking.",
      highlights: [
        "Recursive Category Hierarchy: Dynamic parent-child tree generator supporting unlimited nesting depth and dynamic top navigation.",
        "Admin Control Dashboard: Single-request initial data hydration, interactive category tree with modal batch updates, and visual order pipeline manager.",
        "Customer Storefront App: Price-segmented product grouping, guest cart auto-merging with MongoDB upon login, and 4-step guided checkout.",
        "Robust File Pipeline: Multer storage engine handling product images, category icons, and promotional banners with disk and cloud storage options."
      ],
      technologies: [
        "React 18",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Mongoose",
        "Redux Toolkit",
        "JWT",
        "Multer",
        "RESTful APIs"
      ]
    },
    {
      title: "V-Network — Full-Featured Social Media Platform",
      stackType: "MERN Stack",
      subtitle: "Real-Time Social Networking & WebRTC Calling",
      githubUrl: "https://github.com/bbaymistery/mernprojects_/tree/main/1_social_media",
      description: "A production-ready, full-stack MERN social networking application inspired by Instagram, featuring real-time messaging, WebRTC peer-to-peer video/audio calling, instant notifications, interactive social feeds with Cloudinary multi-image uploads, and dark mode support.",
      highlights: [
        "Real-Time Messaging & Calling: Low-latency 1-on-1 direct chat with Socket.io and high-definition P2P audio/video calling via PeerJS (WebRTC).",
        "Authentication & Security: Dual-token system with JWT access tokens and secure HTTP-only Refresh Token cookies, backed by bcrypt encryption.",
        "Interactive Social Feeds: Dynamic home feed, nested comment replies, instant like/unlike, bookmarking, and trending discover feed.",
        "Cloudinary Media Pipeline: Multi-image media uploads with secure URL and public_id persistence across user posts and profiles."
      ],
      technologies: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "Socket.io",
        "WebRTC (PeerJS)",
        "Redux Thunk",
        "Cloudinary",
        "JWT",
        "Bootstrap 5"
      ]
    },
    {
      title: "NestJS E-Commerce Backend REST API",
      stackType: "NestJS & PostgreSQL",
      subtitle: "High-Performance Cloud Database RESTful Architecture",
      githubUrl: "https://github.com/bbaymistery/nest_Ecommerce/tree/main",
      description: "An enterprise-grade, high-performance e-commerce backend application developed with NestJS, TypeORM, and PostgreSQL (Neon Cloud Database). Implements Role-Based Access Control (RBAC), complex SQL query aggregations, circular dependency resolution, and automated inventory reconciliation.",
      highlights: [
        "Complex QueryBuilder Operations: Dynamic product filtering, pagination, and SQL aggregations for review counts and average ratings.",
        "Automated Inventory Reconciliation: Automated stock updates when order states change to delivered or cancelled.",
        "Modular Security & RBAC: Custom JWT AuthenticationGuard, AuthorizeGuard (ADMIN / USER), and @CurrentUser decorator.",
        "Response Serialization Interceptors: RxJS pipe and map serialization interceptors stripping extraneous database columns for clean payloads."
      ],
      technologies: [
        "NestJS",
        "TypeScript",
        "PostgreSQL (Neon DB)",
        "TypeORM",
        "JWT",
        "Bcrypt",
        "RxJS",
        "Class Validator",
        "RESTful APIs"
      ]
    }
  ],

  skillsCategorized: [
    {
      category: "Frontend & UI Engineering",
      skills: [
        "JavaScript",
        "TypeScript",
        "React",
        "Next.js",
        "React Native",
        "Micro Frontends (MFE)",
        "Module Federation",
        "HTML5 / CSS3",
        "Sass / SCSS",
        "Tailwind CSS",
        "Shadcn UI / Radix Primitives",
        "Storybook",
        "Material UI (MUI)",
        "Bootstrap",
        "Ant Design",
        "Styled Components",
        "Figma",
        "Accessibility (WCAG 2.1 AA)"
      ]
    },
    {
      category: "State Management & Data Fetching",
      skills: [
        "TanStack Query (React Query)",
        "RTK Query",
        "Context API",
        "Redux Toolkit",
        "Redux Thunk",
        "Zustand",
        "REST APIs"
      ]
    },
    {
      category: "Rendering, SEO & Performance",
      skills: [
        "SSR / SSG / ISR / RSC",
        "Streaming SSR",
        "Hydration",
        "Partial Hydration",
        "Code Splitting",
        "Lazy Loading",
        "Critical CSS",
        "HTTP Caching (Cache-Control, CDN)",
        "Virtualization (react-window)",
        "API-driven Localization",
        "Technical SEO / GEO",
        "Performance Optimization",
        "Core Web Vitals",
        "Debugging & Troubleshooting"
      ]
    },
    {
      category: "Payments",
      skills: [
        "Stripe",
        "PayPal",
        "American Express"
      ]
    },
    {
      category: "Backend & Microservices Architecture",
      skills: [
        "Node.js",
        "Express.js",
        "NestJS",
        "Microservices Architecture",
        "API Gateway",
        "JWT / OAuth2 / Auth0",
        "Message Queues",
        "WebSockets / Socket.io",
        "GraphQL",
        "Headless CMS"
      ]
    },
    {
      category: "Databases, BaaS & ORMs",
      skills: [
        "PostgreSQL",
        "MongoDB",
        "Mongoose",
        "NoSQL",
        "Supabase",
        "Redis",
        "Prisma",
        "TypeORM",
        "Neon DB"
      ]
    },
    {
      category: "Build Tools & Monorepo",
      skills: [
        "Turborepo / Nx",
        "Webpack",
        "Vite",
        "Babel"
      ]
    },
    {
      category: "CI/CD, Infrastructure & Cloud",
      skills: [
        "CI/CD",
        "Version Control Systems (Git / GitHub)",
        "Docker",
        "AWS (IAM, VPC, EC2, S3, RDS, DynamoDB, CloudWatch, Route 53)",
        "Vercel",
        "Netlify",
        "Cloudinary"
      ]
    },
    {
      category: "Testing & Quality Assurance",
      skills: [
        "Jest",
        "React Testing Library",
        "Cypress",
        "Playwright",
        "Unit Testing",
        "Integration Testing",
        "End-to-End (E2E) Testing"
      ]
    },
    {
      category: "AI Integration",
      skills: [
        "LLM Integration",
        "Large Language Model Operations (LLMOps)",
        "MCP (Model Context Protocol)"
      ]
    },
    {
      category: "AI tools I use",
      skills: [
        "Antigravity",
        "Cursor",
        "Claude"
      ]
    },
    {
      category: "Agile, Mentorship & Collaboration",
      skills: [
        "Agile / Scrum",
        "Backlog Refinement",
        "Mentorship / Code Review",
        "Cross-functional Collaboration",
      ]
    }
  ],

  education: [
    {
      degree: "Bachelor in Public Finance",
      institution: "Sakarya University, Turkey",
      period: "Sept 2016 – Jun 2020",
      bullets: [
        "Graduated with a Cumulative GPA of 3.2/4.0.",
        "Twice awarded the Honor Certificate for outstanding academic excellence."
      ]
    }
  ],

  languages: [
    { name: "Azerbaijani", level: "Native" },
    { name: "Turkish", level: "Fluent" },
    { name: "English", level: "C1" },
    { name: "Russian", level: "B1" }
  ],

  community: [
    {
      role: "Founder & Organizer",
      name: "Speak Socially",
      url: "https://www.instagram.com/speak__socially",
      location: "Baku",
      period: "Ongoing",
      description: "Founded and run a language-exchange community for locals, expats and travelers; hosted 200+ events."
    }
  ]
};
