import { Gallery } from "@/components/Gallery";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";
import { ExternalArrowIcon, SkillIcon } from "@/components/BrandIcons";
import { CursorFollower } from "@/components/CursorFollower";
import { FooterCrowdCanvas } from "@/components/FooterCrowdCanvas";
import { GitHubCalendar } from "@/components/GitHubCalendar";
import { PixelBadgeButton } from "@/components/PixelBadgeButton";
import { ProjectCard } from "@/components/ProjectCard";
import { RevealSection } from "@/components/RevealSection";
import { SessionTimer } from "@/components/SessionTimer";
import { SmoothScroll } from "@/components/SmoothScroll";
import { TopBar } from "@/components/TopBar";
import { portfolioData } from "@/data/portfolio";

function SectionHeading({
  id,
  prefix,
  accent,
}: {
  id: string;
  prefix: string;
  accent: string;
}) {
  return (
    <h2
      id={id}
      className="font-dot text-[clamp(1.5rem,7.65vw,2.5rem)] leading-[1.2] tracking-[-0.02em] text-foreground"
    >
      {prefix}
      <span className="text-red-500">{accent}</span>
    </h2>
  );
}

function renderTextWithInlineLinks(
  text: string,
  inlineLinks: Record<string, string>
): React.ReactNode {
  const keys = Object.keys(inlineLinks);
  if (keys.length === 0) return text;
  const pattern = new RegExp(`\\b(${keys.map((k) => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})\\b`, "g");
  const parts = text.split(pattern);

  return parts.map((part, idx) => {
    const href = inlineLinks[part];
    if (!href) return part;
    return (
      <a
        key={`${part}-${idx}`}
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="whitespace-nowrap text-foreground underline decoration-red-500/60 underline-offset-4 transition-colors hover:text-red-400 hover:decoration-red-400"
      >
        {part}
      </a>
    );
  });
}

export default function HomePage() {
  const {
    site,
    nav,
    hero,
    gallery,
    contact,
    skills,
    featuredProjects,
    additionalProjects,
    experience,
    education,
    recognition,
    contribution,
    credits,
  } = portfolioData;

  return (
    <>
      <SmoothScroll />
      <CursorFollower />
      <div className="relative z-10 flex min-h-screen w-full flex-col items-center px-3 pt-4 pb-12 sm:px-6 sm:pt-6 sm:pb-20">
        <div className="mb-2 w-full max-w-[1392px] sm:mb-4">
          <TopBar
            navItems={nav}
            subtitle={site.topSubtitle}
            statusAriaLabel={site.statusAriaLabel}
          />
        </div>

        <main
          id="main-content"
          className="glass flex w-full max-w-[1392px] flex-col items-center rounded-t-3xl border-b-0 px-4 py-7 sm:px-8 sm:py-12"
        >
          <div className="flex w-full max-w-[720px] flex-col gap-11 sm:gap-16">
            <section id="hero" aria-labelledby="hero-heading" className="flex flex-col gap-4">
              <AnimatedAvatar src={hero.avatar.src} alt={hero.avatar.alt} />
              <h1
                id="hero-heading"
                className="font-dot text-[clamp(1.4rem,7.45vw,2.5rem)] leading-tight text-foreground"
              >
                {hero.heading}
              </h1>
              <div className="flex flex-col gap-3">
                {hero.bioParagraphs.map((paragraph) => (
                  <p key={paragraph} className="text-[clamp(1rem,4.25vw,1.125rem)] leading-relaxed font-medium text-pretty text-muted-foreground">
                    {renderTextWithInlineLinks(paragraph, site.inlineLinks)}
                  </p>
                ))}
              </div>
              <div className="mt-1 grid grid-cols-3 gap-1.5 sm:flex sm:gap-3.5">
                {hero.actions.map((action) => (
                  <PixelBadgeButton key={action.label} action={action} compact />
                ))}
              </div>
              <div className="pt-4">
                <GitHubCalendar username={hero.githubUsername} />
              </div>
            </section>

            <RevealSection id="projects" labelledBy="projects-heading" className="flex flex-col gap-6">
              <SectionHeading
                id="projects-heading"
                prefix={featuredProjects.headingPrefix}
                accent={featuredProjects.headingAccent}
              />
              <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                {featuredProjects.items.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                {additionalProjects.map((project) => (
                  <article key={project.title} className="glass-soft flex flex-col gap-3 rounded-2xl p-5">
                    <div className="flex flex-col gap-1">
                      <p className="text-xs font-medium text-red-300">{project.category}</p>
                      <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
                      <p className="text-xs text-muted-foreground">{project.context}</p>
                    </div>
                    <p className="flex-1 text-sm leading-relaxed text-muted-foreground">{project.description}</p>
                    {project.links.length > 0 && (
                      <div className="flex flex-wrap gap-x-4 gap-y-1">
                        {project.links.map((link) => (
                          <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"
                            aria-label={`${link.label} – ${project.title}`}
                            className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-red-300 transition-colors hover:text-red-200">
                            {link.label} <ExternalArrowIcon />
                          </a>
                        ))}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </RevealSection>

            <RevealSection id="experience" labelledBy="experience-heading" className="flex flex-col gap-6">
              <SectionHeading id="experience-heading" prefix="Work " accent="experience." />
              <div className="glass-soft divide-y divide-white/10 rounded-2xl px-5 sm:px-6">
                {experience.map((item) => (
                  <article key={item.company} className="flex flex-col gap-2 py-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="text-lg font-semibold">{item.company}</h3>
                      <span className="font-gothic text-xs text-muted-foreground">{item.date}</span>
                    </div>
                    <p className="text-sm font-medium text-red-300">{item.role}</p>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                  </article>
                ))}
              </div>
              <div className="glass-soft flex flex-col gap-2 rounded-2xl p-5 sm:p-6">
                <p className="font-gothic text-sm text-red-300">Education</p>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">{education.institution}</h3>
                </div>
                <p className="text-sm text-foreground">{education.degree}</p>
                <p className="text-sm text-muted-foreground">{education.date} · {education.location}</p>
              </div>
            </RevealSection>

            <RevealSection id="recognition" labelledBy="recognition-heading" className="flex flex-col gap-6">
              <SectionHeading id="recognition-heading" prefix="Recognition & " accent="milestones." />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {recognition.map((item) => (
                  <article key={item.title} className="glass-soft flex flex-col gap-2 rounded-2xl p-5">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
                      <h3 className="font-semibold leading-snug">{item.title}</h3>
                      {item.date && <span className="font-gothic text-xs text-red-300">{item.date}</span>}
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{item.detail}</p>
                  </article>
                ))}
              </div>
            </RevealSection>

            <RevealSection id="gallery" labelledBy="gallery-heading" className="flex flex-col gap-6">
              <SectionHeading
                id="gallery-heading"
                prefix={gallery.headingPrefix}
                accent={gallery.headingAccent}
              />
              <Gallery items={gallery.items} />
            </RevealSection>

            <RevealSection id="open-source" labelledBy="source-heading" className="flex flex-col gap-6">
              <SectionHeading id="source-heading" prefix="Open " accent="source." />
              <a
                href={contribution.href}
                target="_blank"
                rel="noopener noreferrer"
                className="glass-soft flex flex-col gap-2 rounded-2xl p-5 transition-colors hover:border-red-400/60"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-lg font-medium">{contribution.title}</h3>
                  <span className="inline-flex items-center gap-1.5 text-sm text-red-400">
                    {contribution.label} <ExternalArrowIcon />
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{contribution.description}</p>
              </a>
            </RevealSection>

            <RevealSection id="skills" labelledBy="skills-heading" className="flex flex-col gap-4">
              <SectionHeading
                id="skills-heading"
                prefix={skills.headingPrefix}
                accent={skills.headingAccent}
              />
              <div className="mt-2 flex flex-col gap-6">
                {skills.groups.map((group) => (
                  <div key={group.category} className="flex flex-col gap-3">
                    <h3 className="font-gothic text-sm text-muted-foreground">{group.category}</h3>
                    <div className="flex flex-wrap gap-3">
                    {group.items.map((skill) => {
                      const content = (
                        <span className="inline-flex h-[34px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-sm font-medium text-foreground/90 transition-all duration-200 hover:border-red-500/45 hover:bg-red-500/15">
                          {"iconKey" in skill && skill.iconKey && <SkillIcon iconKey={skill.iconKey} />}
                          <span>{skill.name}</span>
                        </span>
                      );

                      return "href" in skill && skill.href ? (
                        <a
                          key={skill.name}
                          href={skill.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex no-underline"
                        >
                          {content}
                        </a>
                      ) : (
                        <span key={skill.name} className="inline-flex">
                          {content}
                        </span>
                      );
                    })}
                    </div>
                  </div>
                ))}
              </div>
            </RevealSection>

            <RevealSection id="contact" labelledBy="contact-heading" className="flex flex-col gap-4">
              <SectionHeading id="contact-heading" prefix="Get in " accent="touch." />
              <p className="text-[17px] leading-relaxed text-muted-foreground sm:text-[18px]">
                Building something in AI, software, or brand strategy? I’d love to connect about internships, projects, hackathons, and collaborations.
              </p>
              <div className="grid grid-cols-2 gap-2 max-sm:[&>a:last-child]:col-span-2 sm:flex sm:flex-wrap sm:items-center sm:gap-3.5">
                {contact.links.map((link) => (
                  <PixelBadgeButton key={link.label} action={link} />
                ))}
              </div>
            </RevealSection>

            <RevealSection className="flex flex-col">
              <SessionTimer />
            </RevealSection>

            {/* Footer / Credits inside the glass panel */}
            <footer id="credits" className="flex flex-col gap-6 pt-2">
              <hr className="dotted-divider" />

              <dl className="mx-auto grid w-full max-w-md grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-2 text-sm max-[420px]:grid-cols-1 max-[420px]:text-center max-[420px]:[&>dt]:mt-2 max-[420px]:[&>dt]:text-center">
                <dt className="text-right text-muted-foreground">Crafted by</dt>
                <dd className="font-medium text-red-500">{credits.craftedBy}</dd>

                <dt className="text-right text-muted-foreground">Email</dt>
                <dd className="min-w-0 break-all sm:break-normal">
                  <a
                    href={`mailto:${credits.email}`}
                    className="text-foreground/85 underline-offset-4 transition-colors hover:text-red-400 hover:underline"
                  >
                    {credits.email}
                  </a>
                </dd>

                <dt className="text-right text-muted-foreground">GitHub</dt>
                <dd className="min-w-0">
                  <a
                    href={credits.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/85 underline-offset-4 transition-colors hover:text-red-400 hover:underline"
                  >
                    @parmesharazeez
                  </a>
                </dd>

                <dt className="text-right text-muted-foreground">LinkedIn</dt>
                <dd className="min-w-0">
                  <a
                    href={credits.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/85 underline-offset-4 transition-colors hover:text-red-400 hover:underline"
                  >
                    in/parmeshar
                  </a>
                </dd>

                <dt className="text-right text-muted-foreground">Substack</dt>
                <dd>
                  <a
                    href={credits.substackUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/85 underline-offset-4 transition-colors hover:text-red-400 hover:underline"
                  >
                    Still Building
                  </a>
                </dd>

                <dt className="text-right text-muted-foreground">Built with</dt>
                <dd className="min-w-0 text-foreground/80">{credits.stackSummary}</dd>
              </dl>
            </footer>
          </div>
        </main>

        {/* Bottom animated dot-wave canvas attached to glass panel */}
        <FooterCrowdCanvas />

        {/* Oversized faded Doto watermark wordmark at bottom */}
        <div
          className="pointer-events-none w-full max-w-[1392px] overflow-hidden pt-3 select-none"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 1200 165"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="font-dot w-full translate-y-[26%] text-red-500"
          >
            <defs>
              <linearGradient
                id="parmeshar_wordmark_grad"
                x1="600"
                y1="0"
                x2="600"
                y2="165"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0.55" stopColor="currentColor" stopOpacity="0" />
                <stop offset="1" stopColor="currentColor" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <text
              x="50%"
              y="50%"
              textAnchor="middle"
              dominantBaseline="central"
              stroke="currentColor"
              strokeOpacity="0.12"
              strokeWidth="2"
              fill="url(#parmeshar_wordmark_grad)"
              style={{ fontSize: "156px", fontWeight: 900 }}
            >
              {site.watermarkText}
            </text>
          </svg>
        </div>
      </div>

      {/* Subtle progressive bottom viewport fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed bottom-0 left-0 z-20 h-7 w-full bg-gradient-to-t from-[#0a0808] via-[#0a0808]/60 to-transparent sm:h-12"
      />
    </>
  );
}
