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
  iconKey:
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

const substackUrl = "https://substack.com/@parmeshar";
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
      "Still Building": "https://stillbuildingbyparmeshar.substack.com/",
    },
  },

  nav: [
    { id: "projects", label: "Projects", href: "#projects" },
    { id: "recognition", label: "Recognition", href: "#recognition" },
    { id: "gallery", label: "Gallery", href: "#gallery" },
    { id: "skills", label: "Skills", href: "#skills" },
    { id: "contact", label: "Contact", href: "#contact" },
  ] satisfies NavItem[],

  hero: {
    heading: "hey, i’m parmeshar.",
    bioParagraphs: [
      "I landed my first web dev internship at 15. Since then I’ve won four hackathons, built a 3D drone game, and taught my GitHub graph to play Snake.",
      "As a Google Campus Ambassador, I run hands-on Gemini workshops. I share the wins and the false starts in Still Building.",
      "I founded Zyreon and became my own client for Wallwave’s first drop. The whole campaign came down to “Would I hang this flag above my hostel bed?” All 52 sold.",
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
        category: "Tooling",
        items: [
          { name: "Git", href: "https://git-scm.com", iconKey: "git" },
          { name: "GitHub", href: "https://github.com", iconKey: "github" },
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
          "I founded Zyreon to help brands find their voice. I built the site so founders can explore our work and try the client demo.",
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
