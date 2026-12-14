import type {
  EducationEntry,
  ExperienceItem,
  ProjectItem,
  SkillItem,
  SocialLinkItem,
} from "../types/portfolio";

export const SITE_META = {
  name: "Yuktha",
  fullName: "Yuktha Kiran V",
  handle: "@yukthakiranv",
  location: "Bengaluru, IN",
  degree: "BTech IT · III Year · Christ University",
  availability: "Seeking SWE & UI/UX internships",
  email: "yukthakiranv@gmail.com",
  phone: "+91 9008581762",
  githubUrl: "https://github.com/yuktha-kiran",
  heroHeading: "Hi, I'm Yuktha.",
  heroTagline:
    "I design things, build things, and occasionally make things that probably didn't need to exist.",
  heroIntro:
  "I'm a third-year BTech Information Technology student at Christ University, Bangalore—building full-stack web apps with Java, Spring Boot, Angular, React, and MySQL while exploring UI/UX design and creative technology.",
  resumeSummary:
    "Third-year BTech Information Technology student with hands-on full-stack experience in Java, Spring Boot, Angular, React, and MySQL. Built and tested REST APIs, debugged JWT authentication flows, and shipped live client websites across 2 years of real-world internships and student leadership.",
};

export const EDUCATION: EducationEntry[] = [
  {
    degree: "BTech in Information Technology (III Year)",
    institution: "Christ University, Bangalore",
    period: "June 2024 – Present",
    score: "CGPA 3.51",
    notes: [
      "Head, ASCII (Association of Students of Computer Science and Information Technology with Innovation)",
      "Ex-Head of Committee, Student Welfare Office",
      "Ex-Intern at Larsen & Toubro Pvt Ltd & Christ Incubation and Consultancy Foundation (CICF)",
      "1st place in Procession, 3rd place in Theme Portrayal",
    ],
  },
  {
    degree: "XII Grade (CBSE) — Physics, Chemistry, Math, Information Practices",
    institution: "Sri Chaitanya, Bangalore",
    period: "2022 – 2024",
    score: "CGPA 8.21",
  },
  {
    degree: "X Grade (ICSE) — Mathematics, Sciences, Computer Applications, English, Kannada",
    institution: "Cluny Convent High School",
    period: "Completed Mar 2022",
    score: "CGPA 9.05",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "busnett",
    slug: "busnett",
    index: "01",
    name: "BusNett",
    tagline: "Live bus tracking & passenger occupancy clarity, deployed on the web",
    shortDescription:
      "A deployed public transportation tracking and passenger occupancy monitoring web app that helps riders check live bus locations and occupancy before boarding.",
    category: "Product Design · Deployed Web App",
    year: "2026",
    role: "UI/UX Designer & Frontend Developer",
    timeline: "Deployed on Vercel",
    technologies: ["React", "Vite", "JavaScript", "Vercel", "Figma"],
    layout: "featured",
    accent: "blue",
    mockup: "busnett",
    liveUrl: "https://bus-nett.vercel.app",
    repoUrl: "https://github.com/yuktha-kiran/BusNett",
    caseStudy: {
      overview:
        "Urban bus riders rarely know whether an approaching bus is empty enough to board or already packed shoulder-to-shoulder. BusNett pairs live route locations with an intuitive crowd-occupancy tracker so commuters can decide at a glance whether to board or wait.",
      challenge:
        "Transit apps are often cluttered with dense timetables and noisy map pins. The challenge was translating route coordinates and occupancy status into calm, scannable UI readable on the move.",
      approach: [
        "Mapped daily commuter decision points to surface arrival clarity and passenger occupancy first.",
        "Built a fast, lightweight React + Vite frontend deployed live on Vercel for instant mobile access.",
        "Designed accessible three-tier occupancy indicators combining color, bars, and explicit seat/standing labels.",
      ],
      designDecisions: [
        "Replaced vague crowd labels with coach-zone occupancy bars and clear percentage estimates.",
        "Used high-contrast tabular monospace numbers for arrival countdowns so estimates never jitter.",
        "Kept navigation minimal so riders reach their stop status in two taps.",
      ],
      technicalNotes:
        "Built with React, Vite, and modular JavaScript state management; continuously deployed on Vercel with clean responsive breakpoints.",
      outcomes: [
        "Live and publicly accessible at bus-nett.vercel.app.",
        "Clean foundation for pairing real-time transit feeds with commuter-friendly UX.",
      ],
      metrics: [
        { label: "Status", value: "Live on Vercel" },
        { label: "Load States", value: "3 Accessible Tiers" },
        { label: "Stack", value: "React · Vite · JS" },
      ],
    },
  },
  {
    id: "loan-made-easy",
    slug: "loan-made-easy",
    index: "02",
    name: "Loan Made Easy",
    tagline: "Live client loan application portal built at Ardens Candela",
    shortDescription:
      "Built the frontend and contributed to application functionality for a live client loan portal shipped during my Systems Integrator role at Ardens Candela.",
    category: "Client Production · Full-Stack",
    year: "2026",
    role: "Frontend & Systems Integrator",
    timeline: "Live Client Delivery",
    technologies: ["Frontend", "HTML/CSS", "JavaScript", "Python", "UI/UX"],
    layout: "tall",
    accent: "orange",
    mockup: "loan-made-easy",
    liveUrl: "https://loanmadeeasy.waadii.ai/services",
    repoUrl: "https://github.com/yuktha-kiran/LoanApplicationPortal",
    caseStudy: {
      overview:
        "Developed during my work at Ardens Candela, Loan Made Easy is a live financial services portal designed to make browsing loan options and submitting applications straightforward for real clients.",
      challenge:
        "Financial portals often overwhelm applicants with multi-page jargon and rigid forms. We needed a trustworthy, approachable service interface that guided users smoothly from service discovery to submission.",
      approach: [
        "Collaborated directly with client stakeholders and team mentors to align layouts with brand guidelines.",
        "Built responsive frontend views and integrated form workflows backed by Python service logic.",
        "Iterated quickly on user and client feedback to sharpen form clarity and visual hierarchy.",
      ],
      designDecisions: [
        "Structured loan services into scannable comparison blocks with clear next steps.",
        "Prioritized mobile-first input ergonomics and clear validation feedback.",
      ],
      technicalNotes:
        "Production frontend connected to Python backend services, deployed live at loanmadeeasy.waadii.ai/services.",
      outcomes: [
        "Shipped to production and actively running for a live client.",
        "Strengthened end-to-end client communication and production polish.",
      ],
      metrics: [
        { label: "Deployment", value: "Live Client Site" },
        { label: "Organization", value: "Ardens Candela" },
        { label: "Stack", value: "Frontend · Python" },
      ],
    },
  },
  {
    id: "desktoprealm",
    slug: "desktoprealm",
    index: "03",
    name: "DesktopRealm",
    tagline: "An interactive museum of fictional desktop operating systems",
    shortDescription:
      "An interactive collection of fictional desktop operating systems—complete with draggable windows, retro-futuristic file explorers, and bespoke OS quirks.",
    category: "Creative Dev · Interaction Design",
    year: "2026",
    role: "Creator, Interface Architect & Frontend Engineer",
    timeline: "Ongoing Personal Lab",
    technologies: ["React", "TypeScript", "CSS Architecture", "Figma"],
    layout: "standard",
    accent: "blue",
    mockup: "desktoprealm",
    repoUrl: "https://github.com/yuktha-kiran",
    caseStudy: {
      overview:
        "What if an operating system had been designed by a 1999 Swiss print studio, or a quiet botanical archive? DesktopRealm is an interactive browser playground housing fictional mini-OS environments you can boot into, drag windows around, and inspect.",
      challenge:
        "Making nostalgia feel crisp and inventive rather than like a slow gimmick—while keeping window management, z-index layering, and keyboard focus clean in React.",
      approach: [
        "Engineered a reusable window-manager engine supporting focus stacking, drag boundaries, minimize-to-dock states, and theme tokens per OS realm.",
        "Crafted distinct visual grammars—from Y2K bevels and bitmap icons to calm editorial monochrome workspaces.",
        "Included playful native micro-apps inside each desktop: a sticky-note pad, a tiny synthesizer, and a readme manifesto.",
      ],
      designDecisions: [
        "Kept all window chrome lightweight with pure CSS borders and SVG glyphs for zero asset lag.",
        "Added keyboard shortcuts and clean close/restore controls so exploration stays effortless on laptops and trackpads.",
      ],
      technicalNotes:
        "Zero-dependency pointer-event window dragging with viewport clamping, modular OS skin tokens, and state-isolated mini-applets.",
      outcomes: [
        "Showcases deep attention to micro-interactions, spatial UI, and expressive visual systems.",
        "Serves as a testing ground for unconventional navigation metaphors.",
      ],
      metrics: [
        { label: "OS Realms", value: "3+ Interactive Skins" },
        { label: "Window Engine", value: "Custom TS Hook" },
        { label: "Vibe", value: "Editorial Y2K" },
      ],
    },
  },
  {
    id: "exosky",
    slug: "exosky",
    index: "04",
    name: "ExoSky",
    tagline: "Charting night skies as seen from distant exoplanets",
    shortDescription:
      "A NASA Space Apps Challenge project transforming astronomical star catalogs into interactive night-sky visualizations from the perspective of known exoplanets.",
    category: "Hackathon · Data Visualization",
    year: "2025",
    role: "UI/UX Lead & Frontend Developer",
    timeline: "48 Hours · NASA Space Apps",
    technologies: ["React", "JavaScript", "Python", "Figma", "Astronomical APIs"],
    layout: "standard",
    accent: "orange",
    mockup: "exosky",
    repoUrl: "https://github.com/yuktha-kiran",
    caseStudy: {
      overview:
        "Built during the NASA International Space Apps Challenge, ExoSky asks a simple, poetic question: if you stood on a confirmed exoplanet light-years away, what would the constellations above you look like?",
      challenge:
        "Raw astronomical catalog datasets can quickly overwhelm non-astronomers. We needed a fast 48-hour pipeline that felt wondrous yet scientifically grounded.",
      approach: [
        "Transformed host-star and nearby catalog coordinates relative to the selected exoplanet frame of reference in Python.",
        "Designed a clean sky-viewer interface with constellation drawing tools, star-class filters, and educational planetary cards.",
        "Balanced dark astronomical sky inspection with crisp editorial side-panels so text remained legible.",
      ],
      designDecisions: [
        "Added a 'Draw Your Own Constellation' overlay so users could connect stars and name custom asterisms.",
        "Displayed Earth's Sun position ('Where is our Sun from here?') as an immediate emotional anchor.",
      ],
      technicalNotes:
        "Vector coordinate projection, magnitude-scaled star rendering, and fast client-side catalog filtering.",
      outcomes: [
        "Shipped a working interactive prototype within the 48-hour NASA Space Apps sprint.",
        "Practiced rapid cross-functional collaboration across data transformation and UI storytelling.",
      ],
      metrics: [
        { label: "Sprint", value: "48h Hackathon" },
        { label: "Event", value: "NASA Space Apps" },
        { label: "Core Feature", value: "3D Sky Re-projection" },
      ],
    },
  },
  {
    id: "password-security-analyzer",
    slug: "password-security-analyzer",
    index: "05",
    name: "Password Security Analyzer",
    tagline: "Transparent, AI-assisted password resilience diagnostics",
    shortDescription:
      "An AI-based password security analysis tool that explains why credentials are vulnerable—surfacing pattern weaknesses, entropy gaps, and actionable fixes.",
    category: "Security Tooling · AI & Engineering",
    year: "2025",
    role: "Full-Stack Developer & UX Designer",
    timeline: "6 Weeks · Applied Build",
    technologies: ["Python", "React", "TypeScript", "Node.js", "MySQL"],
    layout: "standard",
    accent: "blue",
    mockup: "password-analyzer",
    repoUrl: "https://github.com/yuktha-kiran",
    caseStudy: {
      overview:
        "Most password meters boil complex security posture down to a cryptic red-yellow-green bar. Password Security Analyzer pairs heuristic + AI pattern analysis with human-readable explanations so users actually understand structural weaknesses.",
      challenge:
        "Communicating cryptographic concepts like Shannon entropy, dictionary mutations, and brute-force search spaces cleanly—without storing raw passwords.",
      approach: [
        "Designed an evaluation pipeline combining deterministic rule checks, entropy calculation, and pattern-recognition scoring.",
        "Built a real-time breakdown card that pinpoints exact vulnerabilities rather than generic advice.",
        "Enforced strict zero-plaintext persistence—analysis runs ephemerally.",
      ],
      designDecisions: [
        "Replaced vague 'Strong!' badges with estimated crack-time horizons and structural composition chips.",
        "Added a gentle passphrase builder explaining why four unrelated words beat short complex strings.",
      ],
      technicalNotes:
        "Python pattern-scoring service bridged with a responsive React + TypeScript diagnostic console and MySQL audit-log benchmarks.",
      outcomes: [
        "Makes security literacy approachable through transparent visual diagnostics.",
        "Demonstrates end-to-end integration of Python analysis logic with modern frontend state.",
      ],
      metrics: [
        { label: "Storage Policy", value: "Zero Plaintext" },
        { label: "Diagnostics", value: "Entropy + AI Patterns" },
        { label: "Stack", value: "Python · React · MySQL" },
      ],
    },
  },
];

export const SKILLS: SkillItem[] = [
  {
    name: "JavaScript",
    category: "Languages",
    code: "LANG.01",
    note: "Async flows, DOM choreography & interactive web apps",
    accent: "blue",
  },
  {
    name: "TypeScript",
    category: "Languages",
    code: "LANG.02",
    note: "Strict contracts that keep scalable UIs predictable",
    accent: "blue",
  },
  {
    name: "Java",
    category: "Languages",
    code: "LANG.03",
    note: "OOP architecture, Spring Boot REST APIs & core DSA",
  },
  {
    name: "Python",
    category: "Languages",
    code: "LANG.04",
    note: "Client backend services, AI tooling & rapid scripts",
    accent: "orange",
  },
  {
    name: "C",
    category: "Languages",
    code: "LANG.05",
    note: "Systems fundamentals, pointers & algorithmic problem-solving",
  },
  {
    name: "React",
    category: "Frontend",
    code: "UI.01",
    note: "Component systems, custom hooks & deployed Vite apps",
    accent: "blue",
  },
  {
    name: "Angular",
    category: "Frontend",
    code: "UI.02",
    note: "Production enterprise components, SSR fixes & JWT flows",
    accent: "orange",
  },
  {
    name: "Spring Boot",
    category: "Backend & Data",
    code: "SYS.01",
    note: "Owner, Admin & Mechanic REST controllers + Postman testing",
    accent: "blue",
  },
  {
    name: "Node.js",
    category: "Backend & Data",
    code: "SYS.02",
    note: "Event-driven APIs & full-stack JavaScript services",
  },
  {
    name: "Express",
    category: "Backend & Data",
    code: "SYS.03",
    note: "Clean REST routing, middleware & auth pipelines",
  },
  {
    name: "MongoDB",
    category: "Backend & Data",
    code: "DATA.01",
    note: "Flexible document schemas & rapid prototyping",
    accent: "orange",
  },
  {
    name: "MySQL",
    category: "Backend & Data",
    code: "DATA.02",
    note: "Relational modeling, joins & production data integrity",
  },
  {
    name: "Figma",
    category: "Design & Craft",
    code: "DES.01",
    note: "User research, wireframing, prototyping & design systems",
    accent: "blue",
  },
  {
    name: "Git",
    category: "Design & Craft",
    code: "DEV.01",
    note: "Clean branch hygiene, Postman test evidence & team PRs",
  },
  {
    name: "Canva",
    category: "Design & Craft",
    code: "DES.02",
    note: "Brand-consistent social creatives, decks & campaign visuals",
    accent: "orange",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "exp-lnt",
    category: "Internship",
    period: "Apr 2026 – May 2026",
    title: "Software Developer Intern",
    organization: "Larsen & Toubro",
    badge: "Internship",
    summary:
      "Built full-stack features across Spring Boot REST APIs and Angular SSR views, pairing backend reliability with responsive UI fixes.",
    highlights: [
      "Developed REST API controllers for Owner, Admin, and Mechanic modules using Spring Boot and Java.",
      "Performed end-to-end Postman API testing across 11 endpoints and documented test evidence.",
      "Debugged Angular SSR rendering issues, JWT authentication flows, and implemented responsive UI enhancements.",
    ],
  },
  {
    id: "exp-ardens",
    category: "Internship",
    period: "Feb 2026 – Present",
    title: "Systems Integrator",
    organization: "Ardens Candela",
    badge: "Internship",
    summary:
      "Designing, developing, and maintaining live client websites (including Loan Made Easy) alongside brand-aligned digital creatives.",
    highlights: [
      "Designed and shipped fully functional websites for multiple clients that are currently live and running.",
      "Created social media creatives for Instagram & LinkedIn following strict client brand guidelines.",
      "Iterated continuously based on direct feedback from users, mentors, and clients.",
    ],
  },
  {
    id: "exp-krytil",
    category: "Internship",
    period: "Jan 2026 – Present",
    title: "User Interface & User Experience Intern",
    organization: "Krytil",
    badge: "Internship",
    summary:
      "Contributing to the AI Resume Builder product—translating user research into wireframes, interactive prototypes, and usability improvements.",
    highlights: [
      "Supporting product design decisions through user-centered research, wireframing, and prototyping.",
      "Collaborating in cross-functional teams to elevate usability and visual engagement.",
    ],
  },
  {
    id: "exp-cicf",
    category: "Internship",
    period: "Oct 2024 – Dec 2025",
    title: "Digital Marketing Intern",
    organization: "Christ Consulting (CICF)",
    badge: "Internship",
    summary:
      "Crafted visual campaign assets for multiple client companies and volunteered in a research program led by the University of Canberra, Australia.",
    highlights: [
      "Designed brand-consistent visual content for Instagram, LinkedIn, and digital platforms across client accounts.",
      "Volunteered at an international research-based program conducted by University of Canberra, Australia.",
    ],
  },
  {
    id: "exp-lead-ascii",
    category: "Leadership",
    period: "2024 – Present",
    title: "Head, ASCII & Ex-Head of Committee (SWO)",
    organization: "Christ University, Bangalore",
    badge: "Leadership",
    summary:
      "Leading student tech and innovation initiatives at ASCII while drawing on prior committee leadership at the Student Welfare Office.",
    highlights: [
      "Organizing workshops, technical sessions, peer mentorship, and student engagement events.",
      "Recognized with 1st place in Procession and 3rd place in Theme Portrayal.",
    ],
  },
  {
    id: "exp-hack-exosky",
    category: "Hackathon",
    period: "2025",
    title: "NASA Space Apps Challenge — ExoSky",
    organization: "Global Space Apps Hackathon",
    badge: "Hackathon",
    summary:
      "Designed and prototyped an interactive exoplanet night-sky visualizer within a 48-hour sprint, blending astronomical star catalogs with intuitive UI.",
    highlights: [
      "Owned UX architecture, starfield interaction design, and React frontend delivery.",
    ],
  },
  {
    id: "exp-certs",
    category: "Certification",
    period: "2025 – 2026",
    title: "Microsoft AI-901, Oracle Java, L&T UI/UX & Full-Stack",
    organization: "Microsoft · Oracle · L&T Edutech · Udemy",
    badge: "Certifications",
    summary:
      "Completed verified training across cloud AI fundamentals, core OOP Java, human-centered UI/UX design, and full-stack web architecture.",
    highlights: [
      "Microsoft Azure AI Fundamentals (AI-901) — Sept 2026: Generative AI, computer vision, NLP & Azure AI services.",
      "Oracle Java Fundamentals (Jul 2025 – Jan 2026) & Full Stack Web Development Bootcamp (Jan 2026 – Present).",
      "UI/UX Fundamentals — L&T Edutech (Jun – Dec 2025): Usability, wireframing & design thinking.",
    ],
  },
];

export const CURRENTLY_EXPLORING = [
  {
    label: "Full-Stack Craft",
    detail: "Spring Boot REST architectures, JWT auth & Angular/React polish",
  },
  {
    label: "Product & UI/UX",
    detail: "User research, design systems & AI-assisted product workflows",
  },
  {
    label: "Cloud & AI Foundations",
    detail: "Azure AI (AI-901) concepts, computer vision & NLP integration",
  },
  {
    label: "Creative Coding",
    detail: "Fictional OS interfaces, Y2K print grids & tiny browser toys",
  },
];

export const LANGUAGES_KNOWN = [
  { language: "English", level: "Full Proficiency" },
  { language: "Telugu", level: "Full Proficiency" },
  { language: "Kannada", level: "Full Proficiency" },
  { language: "Hindi", level: "Speaking Proficiency" },
  { language: "Tamil", level: "Speaking Proficiency" },
];


export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    label: "Email",
    handle: "yukthakiranv@gmail.com",
    href: "mailto:yukthakiranv@gmail.com",
    kind: "email",
  },
  {
    label: "GitHub",
    handle: "github.com/yuktha-kiran",
    href: "https://github.com/yuktha-kiran",
    kind: "github",
  },
  {
    label: "LinkedIn",
    handle: "linkedin.com/in/yukthakiranv",
    href: "https://www.linkedin.com/in/yukthakiranv/",
    kind: "linkedin",
  },
];