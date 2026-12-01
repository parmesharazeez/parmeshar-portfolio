export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface ActionLink {
  label: string;
  href: string;
  icon: "github" | "drone" | "mail" | "linkedin" | "link";
  variant: "red" | "neutral";
  /** Shown as a non-clickable placeholder pill if href is empty and showEmptyLinkPlaceholders is true */
  placeholderHint?: string;
}

export interface GalleryItem {
  id: string;
  /** Leave empty ("") to render a clearly labelled placeholder tile */
  src: string;
  alt: string;
  caption?: string;
  placeholderLabel: string;
  /** Grid span classes matching the reference 6-tile bento layout */
  spanClass: string;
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
  /** Short badge shown inside the bottom-left cutout notch (e.g. "2026" or "Open PR #16") */
  notchLabel: string;
  /** Displayed in the card footer status line — keeps ownership & PR state accurate */
  statusLabel: string;
  /** Optional small pill badge near the title (e.g. "Contribution · Open PR") */
  roleBadge?: string;
  description: string;
  /** Leave empty ("") to hide the action link */
  repoUrl: string;
  ctaLabel: string;
  /** Leave empty ("") to render an original wireframe/dot-matrix screenshot placeholder */
  screenshot: string;
  screenshotAlt: string;
  placeholderKind: "skydrop" | "agentbus-pr" | "generic";
}

export const portfolioData = {
  site: {
    brandName: "Parmeshar",
    watermarkText: "parmeshar",
    cursorPillText: "Visitor",
    statusAriaLabel: "Status: Building with TypeScript",
    topSubtitle: "Today",
    inlineLinks: {
      Zyreon: "https://zyreon-platform.vercel.app/",
    } as Record<string, string>,
    /**
     * Toggle whether clearly labelled placeholder slots are shown for
     * unprovided items (gallery, project screenshots, LinkedIn URL).
     * Empty href links are never rendered as broken anchors either way.
     */
    showPlaceholders: true,
    showEmptyLinkPlaceholders: true,
    showGithubCalendar: true,
    showEndAnimations: true,
  },

  nav: [
    { id: "hero", label: "Introduction", href: "#hero" },
    { id: "gallery", label: "Gallery", href: "#gallery" },
    { id: "contact", label: "Contact", href: "#contact" },
    { id: "skills", label: "Stacks", href: "#skills" },
    { id: "projects", label: "Projects", href: "#projects" },
  ] satisfies NavItem[],

  hero: {
    heading: "Hi I'm Parmeshar",
    bioParagraphs: [
      "Based in India. CS student, but most of my learning happens outside the classroom.",
      "I'm drawn to the space where technology, creativity, and entrepreneurship collide. From experimenting with AI and building products to launching Zyreon, competing in hackathons, and exploring ideas that probably shouldn't stay in my notes app.",
      "I like building things from scratch, figuring things out as I go, and turning curiosity into something tangible.",
      "Not here to follow a predefined path. Just building, breaking, learning, and seeing how far an idea can go.",
    ],
    avatar: {
      src: "/images/avatar.jpg",
      alt: "Illustrated portrait of Parmeshar wearing a Sikh turban and glasses",
      placeholderLabel: "PHOTO",
      placeholderHint: "Add hero.avatar.src",
    },
    actions: [
      {
        label: "GitHub",
        href: "https://github.com/parmesharazeez",
        icon: "github",
        variant: "red",
      },
    ] satisfies ActionLink[],
    githubUsername: "parmesharazeez",
  },

  gallery: {
    headingPrefix: "Photo ",
    headingAccent: "gallery.",
    subtitle: "",
    items: [
      {
        id: "slot-1",
        src: "/images/gallery/slot-1.jpg",
        alt: "Classical oil-painted portrait remix with ruby visor sunglasses",
        placeholderLabel: "PHOTO 01 · PORTRAIT",
        spanClass: "row-span-2",
      },
      {
        id: "slot-2",
        src: "/images/gallery/slot-2.jpg",
        alt: "Golden-hour timber and glass cabin in misty pine mountains",
        placeholderLabel: "PHOTO 02 · WIDE",
        spanClass: "sm:col-span-2",
      },
      {
        id: "slot-3",
        src: "/images/gallery/slot-3.jpg",
        alt: "Snow-capped Himalayan granite peak with twilight alpenglow",
        placeholderLabel: "PHOTO 03 · SQUARE",
        spanClass: "",
      },
      {
        id: "slot-4",
        src: "/images/gallery/slot-4.jpg",
        alt: "Crimson cherry blossoms over still water at twilight",
        placeholderLabel: "PHOTO 04 · SQUARE",
        spanClass: "",
      },
      {
        id: "slot-5",
        src: "/images/gallery/slot-5.jpg",
        alt: "Matte-obsidian vintage sports coupe under crimson neon rim lighting",
        placeholderLabel: "PHOTO 05 · WIDE",
        spanClass: "sm:col-span-2",
      },
      {
        id: "slot-6",
        src: "/images/gallery/slot-6.jpg",
        alt: "Translucent synthesizer and matte-black rangefinder camera on walnut wood",
        placeholderLabel: "PHOTO 06 · FEATURE",
        spanClass: "col-span-2 sm:col-span-1",
      },
    ] satisfies GalleryItem[],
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
        href: "https://github.com/parmesharazeez",
        icon: "github",
        variant: "neutral",
      },
      {
        label: "Connect on LinkedIn",
        href: "https://www.linkedin.com/in/parmeshar/",
        icon: "linkedin",
        variant: "red",
      },
    ] satisfies ActionLink[],
  },

  skills: {
    headingPrefix: "Skills & ",
    headingAccent: "stacks.",
    subtitle:
      "Core technologies across TypeScript, interactive 3D web graphics, and front-end engineering.",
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
    subtitle:
      "Selected builds and open-source contributions, with screenshot slots ready to customize.",
    items: [
      {
        slug: "skydrop",
        title: "SKYDROP",
        notchLabel: "2026",
        statusLabel: "Personal Project · skydrop",
        roleBadge: "React · Three.js",
        description:
          "A 3D browser drone-delivery game built with React and Three.js.",
        repoUrl: "https://github.com/parmesharazeez/skydrop",
        ctaLabel: "View Code",
        screenshot: "",
        screenshotAlt: "SKYDROP 3D browser drone-delivery game screenshot placeholder",
        placeholderKind: "skydrop",
      },
      {
        slug: "agentbus-cockpit-pr-16",
        title: "AgentBus Cockpit · Stream Tests",
        notchLabel: "Open PR #16",
        statusLabel: "Contribution (Open PR) · StaysUp/agentbus-cockpit",
        roleBadge: "Contribution · Open PR",
        description:
          "Open pull request replacing real-time waits in AgentBus Cockpit's timing-sensitive silent-stream tests with deterministic fake timers.",
        repoUrl: "https://github.com/StaysUp/agentbus-cockpit/pull/16",
        ctaLabel: "View PR #16",
        screenshot: "",
        screenshotAlt:
          "AgentBus Cockpit timing-sensitive stream tests pull request placeholder",
        placeholderKind: "agentbus-pr",
      },
    ] satisfies ProjectItem[],
  },

  credits: {
    craftedBy: "Parmeshar",
    email: "parmesharazeez@gmail.com",
    githubUrl: "https://github.com/parmesharazeez",
    linkedinUrl: "https://www.linkedin.com/in/parmeshar/",
    stackSummary: "Next.js · TypeScript · Tailwind CSS",
  },
} as const;
