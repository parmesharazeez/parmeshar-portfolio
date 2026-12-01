import Image from "next/image";
import { AnimatedAvatar } from "@/components/AnimatedAvatar";
import { BezierMarquee } from "@/components/BezierMarquee";
import { SkillIcon } from "@/components/BrandIcons";
import { CursorFollower } from "@/components/CursorFollower";
import { FooterCrowdCanvas } from "@/components/FooterCrowdCanvas";
import { GitHubCalendar } from "@/components/GitHubCalendar";
import { PixelBadgeButton, PlaceholderBadgeChip } from "@/components/PixelBadgeButton";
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
      className="font-dot text-[2rem] leading-[2.4rem] tracking-[-0.02em] text-foreground sm:text-[2.5rem] sm:leading-[3rem]"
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
        className="text-foreground underline decoration-red-500/60 underline-offset-4 transition-colors hover:text-red-400 hover:decoration-red-400"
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
    credits,
  } = portfolioData;

  const visibleGalleryItems = gallery.items.filter(
    (item) => item.src.trim().length > 0 || site.showPlaceholders
  );
  const showGallery = visibleGalleryItems.length > 0;

  const activeHeroActions = hero.actions.filter((a) => a.href.trim().length > 0);
  const activeContactLinks = contact.links.filter((l) => l.href.trim().length > 0);
  const placeholderContactLinks = site.showEmptyLinkPlaceholders
    ? contact.links.filter((l) => l.href.trim().length === 0)
    : [];
  const showContact = activeContactLinks.length > 0 || placeholderContactLinks.length > 0;

  const visibleSkillsGroups = skills.groups.filter((g) => g.items.length > 0);
  const showSkills = visibleSkillsGroups.length > 0;

  const visibleProjects = featuredProjects.items;
  const showProjects = visibleProjects.length > 0;

  const activeNavIds = new Set<string>(["hero"]);
  if (showGallery) activeNavIds.add("gallery");
  if (showContact) activeNavIds.add("contact");
  if (showSkills) activeNavIds.add("skills");
  if (showProjects) activeNavIds.add("projects");

  const visibleNav = nav.filter((item) => activeNavIds.has(item.id));
  const hasAvatar = hero.avatar.src.trim().length > 0;

  return (
    <>
      <SmoothScroll />
      <CursorFollower label={site.cursorPillText} />

      <div className="relative z-10 flex min-h-screen w-full flex-col items-center px-4 pt-6 pb-20 sm:px-6">
        {/* Top bar: Date, Status Indicator, "Today", and Navigation */}
        <div className="mb-4 w-full max-w-[1392px]">
          <TopBar
            navItems={visibleNav}
            subtitle={site.topSubtitle}
            statusAriaLabel={site.statusAriaLabel}
          />
        </div>

        {/* Main centered translucent surface (rounded top, joined cleanly to footer canvas) */}
        <main
          id="main-content"
          className={`glass flex w-full max-w-[1392px] flex-col items-center px-5 py-8 sm:px-8 sm:py-12 ${
            site.showEndAnimations
              ? "rounded-t-3xl rounded-b-none border-b-0"
              : "rounded-3xl"
          }`}
        >
          <div className="flex w-full max-w-[720px] flex-col gap-16">
            {/* 1. Introduction */}
            <section id="hero" aria-labelledby="hero-heading" className="flex flex-col gap-4">
              {/* Animated Avatar */}
              {hasAvatar ? (
                <AnimatedAvatar src={hero.avatar.src} alt={hero.avatar.alt} />
              ) : (
                <div className="card-dot-grid relative flex size-32 flex-col items-center justify-center rounded-2xl border border-dashed border-red-500/35 bg-[#0e0b0b] p-3 text-center">
                  <span className="font-dot text-lg text-red-400">
                    {hero.avatar.placeholderLabel}
                  </span>
                  <span className="mt-1 font-mono text-[10px] leading-tight text-muted-foreground">
                    {hero.avatar.placeholderHint}
                  </span>
                </div>
              )}

              <h1
                id="hero-heading"
                className="font-dot text-[2rem] leading-[2.4rem] tracking-[-0.02em] text-foreground sm:text-[2.5rem] sm:leading-[3rem]"
              >
                {hero.heading}
              </h1>

              <div className="flex flex-col gap-3">
                {hero.bioParagraphs.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className="text-[17px] font-medium leading-relaxed text-muted-foreground sm:text-[18px]"
                  >
                    {renderTextWithInlineLinks(paragraph, site.inlineLinks)}
                  </p>
                ))}
              </div>

              {activeHeroActions.length > 0 && (
                <div className="mt-1 flex flex-wrap items-center gap-3.5">
                  {activeHeroActions.map((action) => (
                    <PixelBadgeButton key={action.label} action={action} />
                  ))}
                </div>
              )}

              {site.showGithubCalendar && hero.githubUsername && (
                <div className="pt-4">
                  <GitHubCalendar username={hero.githubUsername} />
                </div>
              )}
            </section>

            {/* 2. Gallery */}
            {showGallery && (
              <RevealSection id="gallery" labelledBy="gallery-heading" className="flex flex-col gap-4">
                <SectionHeading
                  id="gallery-heading"
                  prefix={gallery.headingPrefix}
                  accent={gallery.headingAccent}
                />
                {gallery.subtitle && (
                  <p className="text-[17px] font-medium leading-relaxed text-muted-foreground sm:text-[18px]">
                    {gallery.subtitle}
                  </p>
                )}

                <div className="gallery-wrap mt-2 w-full">
                  <div className="gallery-bento">
                    {visibleGalleryItems.map((item) => {
                      const hasImg = item.src.trim().length > 0;
                      return (
                        <div
                          key={item.id}
                          className={`group relative overflow-hidden rounded-2xl border transition-colors duration-300 ${
                            hasImg
                              ? "border-white/10 bg-[#0e0b0b] hover:border-red-500/35"
                              : "card-dot-grid border-dashed border-white/15 hover:border-red-500/35"
                          } ${item.spanClass}`}
                        >
                          {hasImg ? (
                            <Image
                              src={item.src}
                              alt={item.alt}
                              fill
                              unoptimized
                              sizes="(max-width: 640px) 50vw, 240px"
                              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
                              <span className="rounded-full border border-white/10 bg-[#0a0808]/80 px-2.5 py-1 font-mono text-[10px] tracking-widest text-muted-foreground uppercase">
                                {item.placeholderLabel}
                              </span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </RevealSection>
            )}

            {/* 3. Contact */}
            {showContact && (
              <RevealSection id="contact" className="flex flex-col gap-4">
                <div
                  aria-label="Contact links"
                  className="flex flex-wrap items-center gap-3.5"
                >
                  {activeContactLinks.map((link) => (
                    <PixelBadgeButton key={link.label} action={link} />
                  ))}
                  {placeholderContactLinks.map((placeholder) => (
                    <PlaceholderBadgeChip key={placeholder.label} action={placeholder} />
                  ))}
                </div>
              </RevealSection>
            )}

            {/* 4. Skills & Stack */}
            {showSkills && (
              <RevealSection id="skills" labelledBy="skills-heading" className="flex flex-col gap-4">
                <SectionHeading
                  id="skills-heading"
                  prefix={skills.headingPrefix}
                  accent={skills.headingAccent}
                />
                <p className="text-[17px] font-medium leading-relaxed text-muted-foreground sm:text-[18px]">
                  {skills.subtitle}
                </p>

                <div className="mt-2 flex flex-col gap-6">
                  {visibleSkillsGroups.map((group) => (
                    <div key={group.category} className="flex flex-wrap gap-3">
                      {group.items.map((skill) => {
                        const content = (
                          <span className="inline-flex h-[34px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-2.5 text-sm font-medium text-foreground/90 transition-all duration-200 hover:border-red-500/45 hover:bg-red-500/15">
                            <SkillIcon iconKey={skill.iconKey} />
                            <span>{skill.name}</span>
                          </span>
                        );

                        return skill.href ? (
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
                  ))}
                </div>
              </RevealSection>
            )}

            {/* Curved Bezier marquee arc */}
            {site.showEndAnimations && (
              <RevealSection className="flex flex-col">
                <BezierMarquee />
              </RevealSection>
            )}

            {/* 5. Featured Projects */}
            {showProjects && (
              <RevealSection id="projects" labelledBy="projects-heading" className="flex flex-col gap-4">
                <SectionHeading
                  id="projects-heading"
                  prefix={featuredProjects.headingPrefix}
                  accent={featuredProjects.headingAccent}
                />
                <p className="text-[17px] font-medium leading-relaxed text-muted-foreground sm:text-[18px]">
                  {featuredProjects.subtitle}
                </p>

                {/* Two-column cutout card grid on desktop */}
                <div className="mt-2 grid grid-cols-1 gap-4 md:grid-cols-2">
                  {visibleProjects.map((project) => (
                    <div
                      key={project.slug}
                      className="md:last:odd:col-span-2 md:last:odd:mx-auto md:last:odd:w-[calc(50%-0.5rem)]"
                    >
                      <ProjectCard project={project} />
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-3.5">
                  <PixelBadgeButton
                    action={{
                      label: "View on GitHub",
                      href: credits.githubUrl,
                      icon: "github",
                      variant: "red",
                    }}
                  />
                </div>
              </RevealSection>
            )}

            {/* Session & Total Time Spent Timers */}
            {site.showEndAnimations && (
              <RevealSection className="flex flex-col">
                <SessionTimer />
              </RevealSection>
            )}

            {/* Footer / Credits inside the glass panel */}
            <footer id="credits" className="flex flex-col gap-6 pt-2">
              <hr className="dotted-divider" />

              <dl className="mx-auto grid w-full max-w-md grid-cols-[auto_minmax(0,1fr)] gap-x-4 gap-y-2 text-sm">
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

                <dt className="text-right text-muted-foreground">Built with</dt>
                <dd className="min-w-0 text-foreground/80">{credits.stackSummary}</dd>
              </dl>
            </footer>
          </div>
        </main>

        {/* Bottom animated dot-wave canvas attached to glass panel */}
        {site.showEndAnimations && <FooterCrowdCanvas />}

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
        className="pointer-events-none fixed bottom-0 left-0 z-20 h-16 w-full bg-gradient-to-t from-[#0a0808] via-[#0a0808]/60 to-transparent"
      />
    </>
  );
}
