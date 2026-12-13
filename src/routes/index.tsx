import { createFileRoute } from "@tanstack/react-router";

const pageTitle = "Venkat Sathwik — Video Editor & Motion Graphics Designer";
const pageDescription =
  "Independent video editor and motion graphics designer building visual worlds where type, rhythm, and space move as one.";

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

const MotionLines = () => (
  <div className="motion-lines" aria-hidden="true">
    {Array.from({ length: 7 }, (_, index) => (
      <span key={index} />
    ))}
  </div>
);

const SectionHeading = ({ eyebrow, title }: { eyebrow: string; title: string }) => (
  <header className="section-heading">
    <p>{eyebrow}</p>
    <h2>{title}</h2>
  </header>
);

function Index() {
  return (
    <main className="portfolio">
      <div className="grain" aria-hidden="true" />
      <nav className="site-nav" aria-label="Primary navigation">
        <a className="monogram" href="#top" aria-label="Venkat Sathwik, home">
          VS<span>°</span>
        </a>
        <div className="nav-meta">
          <span>VISUAL DESIGNER</span>
          <span className="availability">
            <i />
            AVAILABLE FOR PROJECTS
          </span>
        </div>
        <div className="nav-links">
          <a href="#work">WORK</a>
          <a href="#about">ABOUT</a>
          <a href="#contact">CONTACT</a>
        </div>
      </nav>
      <div className="side-index" aria-hidden="true">
        <span>01</span>
        <i />
        <span>06</span>
      </div>

      <section className="hero" id="top" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="hero-kicker">INDEPENDENT CREATIVE / 2025</p>
          <h1 id="hero-title">
            <span>VENKAT</span>
            <span className="outlined">SATHWIK</span>
          </h1>
          <p className="hero-role">VIDEO EDITOR&nbsp; / &nbsp;MOTION GRAPHICS DESIGNER</p>
          <p className="lime-label">MOTION BECOMES SPACE</p>
          <p className="hero-spec">
            3D SCULPTURE • FILM RIBBONS • KEYFRAMES • PARTICLES • TIMELINE CURVES
          </p>
        </div>

        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="planet">
            <span className="planet-ring" />
          </div>
        </div>
        <div className="hero-stamp" aria-hidden="true">
          <span>MOTION</span>
          <b>+</b>
          <span>FORM</span>
        </div>
        <MotionLines />
      </section>

      <section className="work section-panel" id="work" aria-labelledby="work-title">
        <SectionHeading
          eyebrow="ONE CONTINUOUS CAMERA WORLD — NO CARD GRID"
          title="SELECTED WORK"
        />
        <div className="ribbon-stage" aria-hidden="true">
          <div className="ribbon ribbon-a" />
          <div className="ribbon ribbon-b" />
          <div className="project-label project-label-a">
            <span>01 / IDENTITY IN MOTION</span>
            <strong>KINETIC TYPE</strong>
          </div>
          <div className="project-label project-label-b">
            <span>02 / TITLE SEQUENCE</span>
            <strong>NEW DIMENSIONS</strong>
          </div>
          <div className="frame-marker frame-marker-a">FRAME 024</div>
          <div className="frame-marker frame-marker-b">FRAME 108</div>
          <div className="frame-marker frame-marker-c">FRAME 216</div>
        </div>
        <span className="screen-reader-heading" id="work-title">
          Selected Work
        </span>
      </section>

      <section className="lab section-panel" aria-labelledby="lab-title">
        <SectionHeading eyebrow="AFTER EFFECTS TIMELINE ESCAPES INTO 3D SPACE" title="MOTION LAB" />
        <div className="timeline-world" aria-hidden="true">
          <div className="timeline-axis" />
          <div className="keyframe keyframe-one" />
          <div className="keyframe keyframe-two" />
          <div className="keyframe keyframe-three" />
          <div className="curve curve-one" />
          <div className="curve curve-two" />
          <div className="timecode">00:01:17:24</div>
        </div>
        <span className="screen-reader-heading" id="lab-title">
          Motion Lab
        </span>
      </section>

      <section className="about section-panel" id="about" aria-labelledby="about-title">
        <SectionHeading
          eyebrow="EDITORIAL TYPOGRAPHY + CINEMATIC DEPTH"
          title="ABOUT / EXPERIENCE"
        />
        <div className="type-tunnel" aria-hidden="true">
          <span>STORY</span>
          <span>MOTION</span>
          <span>SPACE</span>
        </div>
        <p className="about-note">
          BUILDING VISUAL WORLDS WHERE TYPE, RHYTHM AND SPACE MOVE AS ONE.
        </p>
        <span className="screen-reader-heading" id="about-title">
          About and Experience
        </span>
      </section>

      <section className="skills section-panel" aria-labelledby="skills-title">
        <SectionHeading
          eyebrow="NODES: AFTER EFFECTS / PREMIERE / MOTION / STORY / AI / AUTOCAD"
          title="SKILL CONSTELLATION"
        />
        <div className="constellation" aria-hidden="true">
          {["AE", "PR", "3D", "AI", "CAD", "STORY"].map((skill, index) => (
            <span className={`node node-${index + 1}`} key={skill}>
              {skill}
            </span>
          ))}
          <i className="connection connection-one" />
          <i className="connection connection-two" />
          <i className="connection connection-three" />
          <i className="connection connection-four" />
          <i className="connection connection-five" />
        </div>
        <span className="screen-reader-heading" id="skills-title">
          Skill Constellation
        </span>
      </section>

      <section className="contact section-panel" id="contact" aria-labelledby="contact-title">
        <SectionHeading eyebrow="CONTACT COLLAPSES INTO A SINGLE TIMELINE" title="LET'S CREATE" />
        <div className="contact-timeline" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <i />
        </div>
        <a className="contact-link" href="mailto:hello@venkatsathwik.design">
          <span>START A CONVERSATION</span>
          <i aria-hidden="true">↗</i>
        </a>
        <span className="screen-reader-heading" id="contact-title">
          Let&apos;s create
        </span>
      </section>
    </main>
  );
}
