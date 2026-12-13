import { createFileRoute, Link } from "@tanstack/react-router";
import type { MouseEvent } from "react";

const pageTitle = "Venkat Sathwik Kothamasu — Video Editor & Motion Graphics Designer";
const pageDescription =
  "Video editor and motion graphics designer based in Chirala, Andhra Pradesh, creating corporate video content and motion graphics.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: pageTitle },
      { name: "description", content: pageDescription },
      { property: "og:title", content: pageTitle },
      { property: "og:description", content: pageDescription },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const practiceAreas = [
  {
    number: "01",
    title: "Video editing",
    tool: "ADOBE PREMIERE PRO",
    description: "Professional video content for corporate and creative applications.",
    visual: "edit",
  },
  {
    number: "02",
    title: "Motion graphics",
    tool: "ADOBE AFTER EFFECTS",
    description: "Creative visual content shaped through movement, rhythm, and form.",
    visual: "motion",
  },
  {
    number: "03",
    title: "Visual storytelling",
    tool: "AI-POWERED CONTENT",
    description: "Story-led post-production with care for clarity, detail, and feeling.",
    visual: "story",
  },
];

const skillGroups = [
  { label: "VIDEO & EDITING", items: ["Adobe Premiere Pro", "Corporate video production"] },
  { label: "MOTION DESIGN", items: ["Adobe After Effects", "Motion graphics"] },
  { label: "CREATIVE", items: ["AI-powered content creation", "Visual storytelling"] },
  { label: "TECHNICAL", items: ["AutoCAD", "Architecture"] },
  { label: "PEOPLE", items: ["Communication"] },
];

const education = [
  {
    school: "St. Ann’s College of Engineering and Technology",
    qualification: "Bachelor of Architecture, Civil Engineering",
    dates: "AUG 2021 — APR 2025",
  },
  {
    school: "Vigana Bharathi Junior College",
    qualification: "Intermediate — MPC",
    dates: "JUN 2019 — JUN 2021",
  },
  {
    school: "Sri Gowthami Talent School",
    qualification: "School Education",
    dates: "JUN 2015 — MAR 2019",
  },
];

function SectionIntro({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="section-intro">
      <p className="section-number">{number}<span>/05</span></p>
      <div className="section-intro__body">
        <p className="eyebrow"><span className="eyebrow__line" />{eyebrow}</p>
        <h2>{title}</h2>
        <p className="section-description">{description}</p>
      </div>
    </div>
  );
}

function Index() {
  const navigate = Route.useNavigate();
  const handleSectionClick = (hash: string) => (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
      return;
    }

    event.preventDefault();
    const target = document.getElementById(hash);
    if (!target) return;

    void navigate({ to: "/", hash, resetScroll: false, hashScrollIntoView: false }).then(() => {
      window.requestAnimationFrame(() => {
        target.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
          block: "start",
        });
      });
    });
  };

  return (
    <main className="portfolio-shell">
      <div className="portfolio-grain" aria-hidden="true" />
      <header className="site-header">
        <Link className="brand" to="/" hash="top" onClick={handleSectionClick("top")} aria-label="Venkat Sathwik Kothamasu, home">
          <span className="brand-mark">VS<span>°</span></span>
          <span className="brand-copy">VENKAT SATHWIK<br />KOTHAMASU</span>
        </Link>
        <p className="header-focus">VIDEO <i /> MOTION <i /> STORY</p>
        <nav className="site-nav" aria-label="Primary navigation">
          <Link to="/" hash="expertise" onClick={handleSectionClick("expertise")}>EXPERTISE</Link>
          <Link to="/" hash="experience" onClick={handleSectionClick("experience")}>EXPERIENCE</Link>
          <Link to="/" hash="education" onClick={handleSectionClick("education")}>EDUCATION</Link>
          <Link to="/" hash="contact" onClick={handleSectionClick("contact")}>CONTACT</Link>
        </nav>
      </header>

      <section className="hero-section" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow"><span className="eyebrow__line" />VIDEO EDITOR / MOTION GRAPHICS DESIGNER</p>
          <h1 id="hero-title" className="hero-title">
            <span>VENKAT</span>
            <span className="hero-title__outline">SATHWIK</span>
            <span className="hero-title__last">KOTHAMASU</span>
          </h1>
          <p className="hero-summary">
            Creative and detail-oriented, shaping corporate video content and motion graphics
            with visual storytelling, thoughtful editing, and a technical eye for form.
          </p>
          <div className="hero-actions">
            <Link className="button button--primary" to="/" hash="expertise" onClick={handleSectionClick("expertise")}>
              Explore my craft <span aria-hidden="true">↘</span>
            </Link>
            <Link className="button button--quiet" to="/" hash="contact" onClick={handleSectionClick("contact")}>
              Start a conversation <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="hero-facts">
            <div>
              <span>BASED IN</span>
              <strong>Chirala, Andhra Pradesh</strong>
            </div>
            <i aria-hidden="true" />
            <div>
              <span>FOCUS</span>
              <strong>Video · Motion · Story</strong>
            </div>
          </div>
        </div>

        <div className="hero-art" aria-hidden="true">
          <div className="hero-art__grid" />
          <div className="art-orbit art-orbit--one" />
          <div className="art-orbit art-orbit--two" />
          <div className="art-orbit art-orbit--three" />
          <div className="art-sphere">
            <div className="art-sphere__light" />
            <div className="art-sphere__band" />
          </div>
          <div className="art-crosshair art-crosshair--one" />
          <div className="art-crosshair art-crosshair--two" />
          <div className="art-caption">
            <span>VISUAL STUDY / 01</span>
            <strong>FORM IN<br />MOTION</strong>
          </div>
          <div className="art-axis"><span>FRAME</span><i /><span>SPACE</span></div>
        </div>
        <div className="hero-scroll" aria-hidden="true"><span>SCROLL TO EXPLORE</span><i /></div>
      </section>

      <div className="motion-strip" aria-label="Video editing, motion graphics, corporate video, and visual storytelling">
        <div className="motion-strip__track" aria-hidden="true">
          <span>VIDEO EDITING</span><i />
          <span>MOTION GRAPHICS</span><i />
          <span>CORPORATE VIDEO</span><i />
          <span>VISUAL STORYTELLING</span><i />
          <span>AI-POWERED CONTENT</span><i />
        </div>
      </div>

      <section className="content-section expertise-section" id="expertise" aria-labelledby="expertise-title">
        <SectionIntro
          number="01"
          eyebrow="CREATIVE PRACTICE"
          title="Ideas made visible in motion."
          description="From the first cut to the final frame, I bring editing, motion design, and visual storytelling together."
        />
        <span className="screen-reader-heading" id="expertise-title">Creative practice and areas of expertise</span>
        <div className="practice-grid">
          {practiceAreas.map((area) => (
            <article className={`practice-card practice-card--${area.visual}`} key={area.number}>
              <div className="practice-card__top">
                <span>{area.number} / 03</span>
                <span className="practice-card__arrow" aria-hidden="true">↗</span>
              </div>
              <div className={`practice-visual practice-visual--${area.visual}`} aria-hidden="true">
                {area.visual === "edit" && (
                  <>
                    <div className="edit-frame edit-frame--one" />
                    <div className="edit-frame edit-frame--two" />
                    <div className="edit-play"><i /></div>
                    <div className="edit-timeline"><i /><i /><i /><i /></div>
                  </>
                )}
                {area.visual === "motion" && (
                  <>
                    <div className="motion-ring motion-ring--one" />
                    <div className="motion-ring motion-ring--two" />
                    <div className="motion-ring motion-ring--three" />
                    <div className="motion-core" />
                  </>
                )}
                {area.visual === "story" && (
                  <>
                    <span className="story-word story-word--one">STORY</span>
                    <span className="story-word story-word--two">IN</span>
                    <span className="story-word story-word--three">MOTION</span>
                    <i className="story-rule" />
                  </>
                )}
              </div>
              <div className="practice-card__copy">
                <p className="practice-card__tool">{area.tool}</p>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience" aria-labelledby="experience-title">
        <div className="experience-section__backdrop" aria-hidden="true">01</div>
        <div className="experience-inner">
          <SectionIntro
            number="02"
            eyebrow="STUDIO EXPERIENCE"
            title="A year shaping the frame."
            description="Creative visual content, corporate video, and motion graphics—built through focused post-production."
          />
          <span className="screen-reader-heading" id="experience-title">Professional experience</span>
          <article className="experience-card">
            <div className="experience-card__date">
              <span>SEPTEMBER 2025</span>
              <i />
              <span>SEPTEMBER 2026</span>
            </div>
            <div className="experience-card__content">
              <div className="experience-card__heading">
                <div>
                  <p className="eyebrow">MOTION GRAPHIC DESIGNER</p>
                  <h3>Fly High Animation</h3>
                  <p className="experience-card__location">Hyderabad, India</p>
                </div>
                <span className="experience-card__mark" aria-hidden="true">FH<span>·</span></span>
              </div>
              <div className="experience-card__rule" />
              <ul>
                <li>Created visual content and motion graphics for corporate and creative applications.</li>
                <li>Edited professional video content from assembly through post-production.</li>
                <li>Applied motion design principles and visual storytelling across each frame.</li>
              </ul>
            </div>
          </article>
        </div>
      </section>

      <section className="content-section skills-section" id="skills" aria-labelledby="skills-title">
        <SectionIntro
          number="03"
          eyebrow="TOOLS & STRENGTHS"
          title="A thoughtful mix of craft and curiosity."
          description="Editing, motion, and technical skills grounded in a background in architecture and civil engineering."
        />
        <span className="screen-reader-heading" id="skills-title">Skills and tools</span>
        <div className="skill-list">
          {skillGroups.map((group, index) => (
            <div className="skill-row" key={group.label}>
              <span className="skill-row__index">0{index + 1}</span>
              <h3>{group.label}</h3>
              <div className="skill-tags">
                {group.items.map((skill) => <span className="skill-tag" key={skill}>{skill}</span>)}
              </div>
              <span className="skill-row__plus" aria-hidden="true">+</span>
            </div>
          ))}
        </div>
      </section>

      <section className="education-section" id="education" aria-labelledby="education-title">
        <div className="education-inner">
          <SectionIntro
            number="04"
            eyebrow="EDUCATION"
            title="Built on structure."
            description="A foundation in design, engineering, and the details that make a system work."
          />
          <span className="screen-reader-heading" id="education-title">Education</span>
          <div className="education-list">
            {education.map((item, index) => (
              <article className="education-row" key={item.school}>
                <span className="education-row__index">0{index + 1}</span>
                <div className="education-row__main">
                  <h3>{item.school}</h3>
                  <p>{item.qualification}</p>
                </div>
                <span className="education-row__dates">{item.dates}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact" aria-labelledby="contact-title">
        <div className="contact-section__art" aria-hidden="true">
          <div className="contact-orbit contact-orbit--one" />
          <div className="contact-orbit contact-orbit--two" />
          <div className="contact-orbit contact-orbit--three" />
        </div>
        <div className="contact-inner">
          <SectionIntro
            number="05"
            eyebrow="LET’S CREATE"
            title="Have a story to shape?"
            description="For video editing, motion graphics, or creative collaborations, start a conversation."
          />
          <span className="screen-reader-heading" id="contact-title">Contact Venkat Sathwik Kothamasu</span>
          <div className="contact-links">
            <a className="contact-link contact-link--email" href="mailto:sathwikkothamasu732@gmail.com">
              <span className="contact-link__label">EMAIL</span>
              <span className="contact-link__value">sathwikkothamasu732@gmail.com</span>
              <span className="contact-link__arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-link" href="tel:6281864668">
              <span className="contact-link__label">PHONE</span>
              <span className="contact-link__value">6281864668</span>
              <span className="contact-link__arrow" aria-hidden="true">↗</span>
            </a>
            <a className="contact-link" href="https://www.linkedin.com/in/kothamasu-venkat-sathwik" target="_blank" rel="noreferrer">
              <span className="contact-link__label">LINKEDIN</span>
              <span className="contact-link__value">Connect on LinkedIn</span>
              <span className="contact-link__arrow" aria-hidden="true">↗</span>
            </a>
            <div className="contact-link contact-link--place">
              <span className="contact-link__label">LOCATION</span>
              <span className="contact-link__value">Chirala, Andhra Pradesh, India</span>
              <span className="contact-link__arrow" aria-hidden="true">⌖</span>
            </div>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <Link className="footer-brand" to="/" hash="top" onClick={handleSectionClick("top")}>VS<span>°</span></Link>
        <p>VENKAT SATHWIK KOTHAMASU <i /> VIDEO EDITOR / MOTION GRAPHICS DESIGNER</p>
        <Link to="/" hash="top" className="back-to-top" onClick={handleSectionClick("top")}>BACK TO TOP ↑</Link>
      </footer>
    </main>
  );
}
