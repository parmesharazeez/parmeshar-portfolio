export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
  icon: "github" | "mail" | "linkedin" | "substack";
  variant: "red" | "neutral";
}

export interface SkillItem {
  name: string;
  href?: string;
  iconKey?:
    | "typescript"
    | "react"
    | "nextjs"
    | "threejs"
    | "javascript"
    | "tailwind"
    | "html"
    | "css"
    | "nodejs"
    | "git"
    | "github";
}

export interface SkillGroup {
  category: string;
  items: SkillItem[];
}

export interface ProjectItem {
  slug: string;
  title: string;
  role: string;
  description: string;
  repoUrl: string;
  codeLabel: string;
  liveUrl: string;
  ctaLabel: string;
  screenshot: string;
  screenshotAlt: string;
}

const substackUrl = "https://stillbuildingbyparmeshar.substack.com/";
const githubUrl = "https://github.com/parmesharazeez";
const linkedinUrl = "https://www.linkedin.com/in/parmeshar/";
const zyreonUrl = "https://zyreon.netlify.app/";

export const portfolioData = {
  site: {
    watermarkText: "parmeshar",
    statusAriaLabel: "Building with TypeScript",
    topSubtitle: "Parmeshar",
    inlineLinks: {
      Zyreon: zyreonUrl,
      "Still Building": substackUrl,
    },
  },

  nav: [
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "experience", label: "Experience", href: "#experience" },
    { id: "recognition", label: "Recognition", href: "#recognition" },
    { id: "gallery", label: "Gallery", href: "#gallery" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  hero: {
    heading: "hey, i’m parmeshar.",
    bioParagraphs: [
      "I’m Parmeshar Azeez Singh Bawa, a first-year Computer Engineering student at Thapar (2026–2030). I build at the intersection of AI, software, and product.",
      "I founded Zyreon to help emerging brands find their voice. I enjoy taking an idea from prototype to launch — our first Wallwave flag drop sold all 52 units.",
      "I’m also a Google Gemini Student Ambassador. I share what I’m learning about building, technology, and the internet in Still Building.",
    ],
    avatar: {
      src: "/images/avatar.jpg",
      alt: "Illustrated portrait of Parmeshar wearing a Sikh turban and glasses",
    },
    actions: [
      { label: "GitHub", href: githubUrl, icon: "github", variant: "red" },
      { label: "Substack", href: substackUrl, icon: "substack", variant: "neutral" },
      { label: "LinkedIn", href: linkedinUrl, icon: "linkedin", variant: "neutral" },
    ] satisfies ActionLink[],
    githubUsername: "parmesharazeez",
  },

  gallery: {
    headingPrefix: "Photo ",
    headingAccent: "gallery.",
    items: [
      {
        file: "train.jpg",
        position: "78% center",
        alt: "A subway sign reads “Two things I know for sure. Prayers work and tables turn.”",
        spanClass: "row-span-2",
      },
      {
        file: "hackathon.webp",
        alt: "Developers working under red lights at a late-night hackathon",
        spanClass: "sm:col-span-2",
      },
      {
        file: "zuck.jpg",
        alt: "Mark Zuckerberg at a laptop wearing headphones and raising his middle finger",
        spanClass: "",
      },
      {
        file: "midnight.png",
        alt: "A cream P and orange star over midnight blue contour lines",
        spanClass: "",
      },
      {
        file: "flight.webp",
        alt: "A delivery drone banking above the city at sunset",
        spanClass: "col-span-2 row-start-4 sm:row-start-auto",
      },
      {
        file: "shader.webp",
        alt: "Red filaments woven into a three-dimensional trefoil knot",
        spanClass: "",
      },
    ],
  },

  contact: {
    links: [
      {
        label: "Email me",
        href: "mailto:parmesharazeez@gmail.com",
        icon: "mail",
        variant: "red",
      },
      {
        label: "GitHub",
        href: githubUrl,
        icon: "github",
        variant: "neutral",
      },
      {
        label: "Connect on LinkedIn",
        href: linkedinUrl,
        icon: "linkedin",
        variant: "red",
      },
    ] satisfies ActionLink[],
  },

  skills: {
    headingPrefix: "Tech ",
    headingAccent: "stack.",
    groups: [
      {
        category: "Languages",
        items: [
          { name: "TypeScript", href: "https://www.typescriptlang.org", iconKey: "typescript" },
          { name: "JavaScript", href: "https://developer.mozilla.org/en-US/docs/Web/JavaScript", iconKey: "javascript" },
          { name: "Python" },
          { name: "C" },
          { name: "C++" },
          { name: "SQL" },
          { name: "HTML", href: "https://developer.mozilla.org/en-US/docs/Web/HTML", iconKey: "html" },
          { name: "CSS", href: "https://developer.mozilla.org/en-US/docs/Web/CSS", iconKey: "css" },
        ],
      },
      {
        category: "Frameworks & 3D",
        items: [
          { name: "React", href: "https://react.dev", iconKey: "react" },
          { name: "Next.js", href: "https://nextjs.org", iconKey: "nextjs" },
          { name: "Three.js", href: "https://threejs.org", iconKey: "threejs" },
          { name: "Tailwind CSS", href: "https://tailwindcss.com", iconKey: "tailwind" },
          { name: "Node.js", href: "https://nodejs.org", iconKey: "nodejs" },
        ],
      },
      {
        category: "AI & automation",
        items: [
          { name: "OpenAI API" },
          { name: "Function calling" },
          { name: "Multi-step workflows" },
          { name: "Prompt design" },
        ],
      },
      {
        category: "Tooling",

        items: [
          { name: "Git", href: "https://git-scm.com", iconKey: "git" },
          { name: "GitHub", href: "https://github.com", iconKey: "github" },
          { name: "REST APIs" },
          { name: "VS Code" },
          { name: "Codex" },
        ],
      },
    ] satisfies SkillGroup[],
  },

  featuredProjects: {
    headingPrefix: "Featured ",
    headingAccent: "projects.",
    items: [
      {
        slug: "zyreon",
        title: "Zyreon",
        role: "Founder",
        description:
          "I founded Zyreon, a creative marketing agency for emerging brands. I built the web platform and client demo, combining product development with brand strategy.",
        repoUrl: "https://github.com/parmesharazeez/zyreon-platform",
        codeLabel: "Original code",
        liveUrl: zyreonUrl,
        ctaLabel: "Visit site",
        screenshot: "/images/projects/zyreon-netlify.webp",
        screenshotAlt: "Zyreon’s new homepage with a mountain landscape and a lone hiker",
      },
      {
        slug: "skydrop",
        title: "SKYDROP",
        role: "React · Three.js",
        description:
          "I built a 3D drone game that runs in your browser. Pick up a package, dodge buildings, and land it on the right pad before time runs out.",
        repoUrl: githubUrl + "/skydrop",
        codeLabel: "View code",
        liveUrl: "https://parmesharazeez.github.io/skydrop/",
        ctaLabel: "Play game",
        screenshot: "/images/projects/skydrop.webp",
        screenshotAlt: "SKYDROP’s opening screen with a hovering quadcopter",
      },
    ] satisfies ProjectItem[],
  },

  additionalProjects: [
    {
      title: "CareerFlow",
      category: "Agentic AI · voice interviewing",
      description: "Built a résumé-to-job-description matching tool that identifies skill gaps, creates a seven-day preparation plan, and runs voice interviews with follow-up questions. Scores are explainable, with an offline fallback.",
      context: "Product Space · Agentic AI Hackathon, 2026",
      links: [
        { label: "Try CareerFlow", href: "https://careerflow-jade-eta.vercel.app/" },
        { label: "View code", href: githubUrl + "/careerflow" },
      ],
    },
    {
      title: "Campus Signal",
      category: "Document processing",
      description: "Built a prototype that extracts exam venue changes, deadlines and important updates from campus circulars, memos and poster screenshots.",
      context: "PromptWars · OWASP TIET × Hack2skill, 2026",
      links: [
        { label: "View code", href: githubUrl + "/campus-signal" },
      ],
    },
    {
      title: "Wallwave",
      category: "Product launch · growth",
      description: "Helped launch and promote a limited-run KA flag drop for students. All 52 units sold.",
      context: "Campus marketing, 2026",
      links: [
        { label: "Visit site", href: "https://wall-wave.vercel.app/" },
      ],
    },
    {
      title: "Agentic AI Pipeline",
      category: "Python · OpenAI API",
      description: "Built a task runner that selects functions, calls tools, and passes context during multi-step workflows, with fallback logic for failures.",
      context: "Task orchestration",
      links: [],
    },
    {
      title: "Cosmican Hackathon",
      category: "JavaScript · REST APIs",
      description: "Built and deployed a responsive web prototype in 24 hours, separating the interface into reusable components and handling asynchronous API responses.",
      context: "24-hour development challenge",
      links: [],
    },
    {
      title: "Cross-brand campaign",
      category: "Brand strategy · advertising",
      description: "Developed campaign messaging across food, fitness and lifestyle, adapting the creative direction for multiple channels for a Domino’s × PUMA × Cult.fit campaign concept.",
      context: "Campaign strategy",
      links: [],
    },
  ] satisfies {
    title: string;
    category: string;
    description: string;
    context: string;
    links: { label: string; href: string }[];
  }[],

  experience: [
    {
      company: "Zyreon",
      role: "Founder",
      date: "Jun 2026 – Present",
      description: "Lead product and web development while shaping brand strategy and creative work for emerging brands.",
    },
    {
      company: "Tarahi India",
      role: "Founder’s Office",
      date: "Jul 2026 – Present",
      description: "Work with leadership on product adoption and go-to-market planning at a startup incubated by NSRCEL, IIM Bangalore.",
    },
    {
      company: "Hubalaba",
      role: "Core Team Member",
      date: "Jul 2026 – Present",
      description: "Contribute to early product prototypes and software components; project details remain confidential.",
    },
    {
      company: "YouVah",
      role: "Web Development Intern",
      date: "Dec 2024 – Jan 2025",
      description: "Built responsive components for client-facing web applications and resolved cross-browser rendering issues.",
    },
  ],

  education: {
    institution: "Thapar Institute of Engineering & Technology",
    degree: "B.E. in Computer Engineering",
    date: "2026 – 2030 (expected)",
    location: "Patiala, India",
  },

  recognition: [
    {
      title: "Google Gemini Student Ambassador",
      detail: "Selected for Google's Gemini student ambassador programme.",
      date: "2026",
    },
    {
      title: "McKinsey.org Forward",
      detail: "Accepted into the professional development programme.",
      date: "Dec 2026",
    },
    {
      title: "Saturnalia · Vibe Coding",
      detail: "First place at Thapar Institute of Engineering & Technology.",
      date: "2026",
    },
    {
      title: "Tensor School of CS & AI Bootcamp",
      detail: "National rank 1; awarded a ₹12 lakh scholarship.",
      date: "",
    },
    {
      title: "Newton School HeadStart",
      detail: "Selected from a national pool of over 5,000 applicants.",
      date: "2026",
    },
    {
      title: "Competitive coding",
      detail: "Competition wins at TSCA ’26, IISc Bengaluru Junior Code Clash ’23 and HPE CodeWars ’22.",
      date: "2022 – 2026",
    },
  ],

  contribution: {
    title: "AgentBus Cockpit",
    description:
      "I proposed using fake timers to test silent streams so the tests could skip the wait and check exactly when a timeout fires.",
    href: "https://github.com/StaysUp/agentbus-cockpit/pull/16",
    label: "PR #16 · Closed",
  },

  credits: {
    craftedBy: "Parmeshar",
    email: "parmesharazeez@gmail.com",
    githubUrl,
    substackUrl,
    linkedinUrl,
    stackSummary: "Next.js · TypeScript · Tailwind CSS",
  },
} as const;
