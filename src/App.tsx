import { useEffect, useState } from "react";
import Sculpture from "./Sculpture";

const email = "niloofar.hajilooash@gmail.com";
const nav = [
  ["Work", "#work"],
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Contact", "#contact"],
];

type Project = {
  id: string;
  company: string;
  title: string;
  description: string;
  tags: string[];
  kind: string;
  details: string[];
};
const projects: Project[] = [
  {
    id: "market",
    company: "Tehran Securities Exchange Technology Management",
    title: "Clarity in a complex market.",
    description:
      "Rebuilding the Market Map and refining financial interfaces. Bringing performance, accessibility, and clarity to complex market data.",
    tags: ["React", "Next.js", "Accessibility"],
    kind: "market",
    details: [
      "Rebuilt pages including the Market Map, with a focus on rendering behavior and maintainability.",
      "Investigated production issues across web pages and user flows, and improved API call efficiency.",
      "Developed internal monitoring dashboards and improved screen-reader support.",
    ],
  },
  {
    id: "cinema",
    company: "Bahman Sabz · gishe7",
    title: "Behind the big screen.",
    description:
      "Supporting the cinema experience from both sides of the screen. A ticketing application, dedicated admin tools, and a cinema-owner panel.",
    tags: ["Web applications", "Performance", "SEO"],
    kind: "cinema",
    details: [
      "Maintained the core gishe7 application and improved SEO and website performance by approximately 20%.",
      "Developed the Admin Panel and CinemaOwner Panel.",
      "Built the @gishe7 Bale bot.",
    ],
  },
  {
    id: "systems",
    company: "United Techies",
    title: "Built for the bigger picture.",
    description:
      "From complex ERP and inventory systems to real-time experiences. Building the foundations that help digital products grow.",
    tags: ["TypeScript", "Design systems", "WebSockets"],
    kind: "systems",
    details: [
      "Built ERP and inventory systems, monitoring dashboards, SEO-friendly landing pages, and e-commerce websites.",
      "Worked on Khabar Varzeshi Game and BaziExpress, implementing design systems that contributed to approximately 15% improved user engagement.",
      "Published the encrypted baziexpress-ts-sdk NPM package and built real-time chat with WebSockets.",
      "Developed a customer-engagement PWA for Pasargad Bank and contributed to the design system for its Avand BNPL solution.",
    ],
  },
];
const skills = [
  ["Languages & frameworks", "JavaScript, TypeScript, React, Next.js, Vite"],
  ["State & data", "React Query, RTK Query, SWR, Redux Toolkit, Context API"],
  ["Forms & validation", "Zod, Formik, React Hook Form, Yup"],
  [
    "Web & UI",
    "REST APIs, WebSockets, map integrations, PDF generation, Tailwind CSS, Material UI, Ant Design, Figma",
  ],
  ["Tools", "Git, JIRA"],
];

function ProjectVisual({ kind }: { kind: string }) {
  if (kind === "market")
    return (
      <div className="project-visual market-visual" aria-hidden="true">
        <div className="market-window">
          <div className="mock-top">
            <span className="mock-mark">m.</span>
            <span>Market overview</span>
            <span className="mock-live">Market map</span>
          </div>
          <div className="mock-line">
            <span>One market. A clearer perspective.</span>
            <span>◷</span>
          </div>
          <div className="treemap">
            {Array.from({ length: 16 }, (_, i) => (
              <div key={i} className={`tile tile-${i}`}>
                <span>
                  {
                    [
                      "Industrials",
                      "Technology",
                      "Energy",
                      "Finance",
                      "Materials",
                      "Consumer",
                    ][i % 6]
                  }
                </span>
                <b>
                  {
                    ["+1.24", "+0.86", "−0.32", "+2.18", "+0.74", "−0.58"][
                      i % 6
                    ]
                  }
                  %
                </b>
              </div>
            ))}
          </div>
          <div className="mock-bottom">
            Interface study <span>Illustrative data</span>
          </div>
        </div>
      </div>
    );
  if (kind === "cinema")
    return (
      <div className="project-visual cinema-visual" aria-hidden="true">
        <div className="cinema-word">
          gishe<span>7</span>
        </div>
        <div className="cinema-orbit" />
        <div className="ticket">
          <div className="ticket-top">
            A seat for every story.<span>gishe7</span>
          </div>
          <div className="ticket-bottom">
            <span>
              THE CINEMA
              <br />
              <b>EXPERIENCE</b>
            </span>
            <div className="barcode" />
            <span className="ticket-seat">
              Row 07
              <br />
              Seat 12
            </span>
          </div>
        </div>
        <span className="visual-caption">
          Ticketing & cinema management · Concept study
        </span>
      </div>
    );
  return (
    <div className="project-visual systems-visual" aria-hidden="true">
      <div className="system-grid" />
      <div className="system-node node-one">
        <span className="node-icon">⌘</span>Design systems
      </div>
      <div className="system-node node-two">
        <span className="node-icon">{`{ }`}</span>TypeScript SDK
      </div>
      <div className="system-node node-three">
        <span className="node-icon">◉</span>Real-time experiences
      </div>
      <div className="system-center">
        <svg viewBox="0 0 80 80">
          <path d="M40 7 69 23v34L40 73 11 57V23Z M11 23l29 17 29-17M40 40v33M40 7v33L11 57m29-17 29 17" />
        </svg>
      </div>
      <span className="visual-caption">
        Connected thinking. Consistent interfaces.
      </span>
    </div>
  );
}

function ProjectFeature({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const [expanded, setExpanded] = useState(false);
  return (
    <article className={`project-feature project-${project.kind}`}>
      <ProjectVisual kind={project.kind} />
      <div className="project-copy">
        <p className="project-company">{project.company}</p>
        <h3>{project.title}</h3>
        <p className="project-description">{project.description}</p>
        <ul className="tags" aria-label="Areas of work">
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>
        <button
          className="text-button project-toggle"
          aria-expanded={expanded}
          aria-controls={`${project.id}-details`}
          onClick={() => setExpanded(!expanded)}
        >
          {expanded ? "Close project notes" : "Explore the work"}
          <span className="plus" aria-hidden="true">
            {expanded ? "−" : "+"}
          </span>
        </button>
        <div
          className="project-details"
          id={`${project.id}-details`}
          hidden={!expanded}
        >
          <p className="notes-label">
            Contributions at {project.company.split(" · ")[0]}
          </p>
          <ul>
            {project.details.map((detail) => (
              <li key={detail}>{detail}</li>
            ))}
          </ul>
          <p className="confidential-note">
            Visuals are original concept studies, not product screenshots.
          </p>
        </div>
        <span className="project-index" aria-hidden="true">
          {index === 0
            ? "Financial technology"
            : index === 1
              ? "Entertainment & ticketing"
              : "Platforms & systems"}
        </span>
      </div>
    </article>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.06 },
    );
    document
      .querySelectorAll(".reveal")
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="site-header wrap">
        <a className="wordmark" href="#home" aria-label="Niloofar Hajiloo home">
          niloofar<span className="wordmark-dot">.</span>
        </a>
        <button
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close" : "Menu"}
          <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
        </button>
        <nav
          id="navigation"
          aria-label="Main navigation"
          className={menuOpen ? "nav-open" : ""}
        >
          {nav.map(([label, href]) => (
            <a href={href} key={label} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
        </nav>
        <a className="header-contact" href={`mailto:${email}`}>
          Let’s talk{" "}
          <span className="small-star" aria-hidden="true">
            ✳
          </span>
        </a>
      </header>
      <main id="main">
        <section
          className="hero personal-hero wrap"
          id="home"
          aria-labelledby="hero-title"
        >
          <div className="hero-main">
            <div className="hero-copy">
              <p className="hero-greeting">Hello, I’m</p>
              <h1 id="hero-title">Niloofar Hajiloo.</h1>
              <p className="hero-role">Frontend developer</p>
              <p className="hero-description">
                I build thoughtful, accessible web experiences with React and
                TypeScript. Over the past 4+ years, I’ve worked on financial
                platforms, cinema ticketing, and complex web applications.
              </p>
              <div className="hero-actions">
                <a className="pill-button" href="#work">
                  View selected work
                </a>
                <a
                  className="resume-download"
                  href={`${import.meta.env.BASE_URL}Niloofar_Hajiloo_cv.pdf`}
                  download="Niloofar_Hajiloo_cv.pdf"
                >
                  Download CV <span>PDF</span>
                </a>
              </div>
            </div>
            <div className="hero-portrait">
              <img
                className="profile-photo"
                src={`${import.meta.env.BASE_URL}niloofar-hajiloo.jpeg`}
                alt="Niloofar Hajiloo"
                width="1242"
                height="2208"
                fetchPriority="high"
                decoding="async"
              />
            </div>
          </div>
          <div className="hero-footer">
            <span>
              <span className="location-dot" />
              Based in Tehran, Iran
            </span>
            <span className="hero-principle">
              Thoughtful interfaces. Considered engineering.
            </span>
            <a href="#work" className="scroll-link">
              Scroll to discover <span aria-hidden="true">↓</span>
            </a>
          </div>
        </section>
        <section
          className="work-section wrap"
          id="work"
          aria-labelledby="work-title"
        >
          <div className="section-heading reveal">
            <div>
              <p className="section-kicker">A selection of what I do</p>
              <h2 id="work-title">
                Selected work<span className="heading-dot">.</span>
              </h2>
            </div>
            <p>
              Complex challenges.
              <br />
              Considered solutions.
            </p>
          </div>
          <div className="work-list">
            {projects.map((project, index) => (
              <ProjectFeature
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </section>
        <section
          className="about-section"
          id="about"
          aria-labelledby="about-title"
        >
          <div className="wrap about-layout">
            <div className="about-heading">
              <p className="section-kicker">The person behind the pixels</p>
              <h2 id="about-title">
                A logical mind.
                <br />A considered eye.
              </h2>
              <div className="about-geometry" aria-hidden="true">
                <Sculpture />
              </div>
            </div>
            <div className="about-copy reveal">
              <p className="about-lead">
                I’m Niloofar, a frontend developer drawn to the space where good
                engineering meets thoughtful design.
              </p>
              <p>
                Over the past 4+ years, I’ve worked on complex web applications,
                financial platforms, and digital products. I care about the
                details that make an interface work better: accessible
                interactions, efficient rendering, and systems that are a
                pleasure to build on.
              </p>
              <p>
                My background in geometry shapes how I think. I look for
                patterns, understand how the pieces connect, and turn complexity
                into something clear and usable.
              </p>
              <div className="education">
                <span className="education-symbol" aria-hidden="true">
                  ◇
                </span>
                <div>
                  <h3>Master of Mathematics · Geometry</h3>
                  <p>Khajeh Nasir Toosi University of Technology</p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="skills-section wrap" aria-labelledby="skills-title">
          <div className="skills-intro">
            <p className="section-kicker">The tools behind the thinking</p>
            <h2 id="skills-title">
              A well-considered
              <br />
              toolkit.
            </h2>
            <p>
              The right tools, used with intention.
              <br />
              Built for the problem at hand.
            </p>
          </div>
          <dl className="skill-list">
            {skills.map(([title, values]) => (
              <div className="skill-row" key={title}>
                <dt>{title}</dt>
                <dd>{values}</dd>
              </div>
            ))}
          </dl>
        </section>
        <section
          className="experience-section wrap"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading">
            <div>
              <p className="section-kicker">The journey so far</p>
              <h2 id="experience-title">
                Experience<span className="heading-dot">.</span>
              </h2>
            </div>
            <p>Growing through the work.</p>
          </div>
          <div className="experience-list">
            <article className="experience-row">
              <div className="experience-date">
                <span className="current-dot" />
                Feb 2025 — Present
              </div>
              <div>
                <h3>
                  Tehran Securities Exchange
                  <br className="desktop-break" /> Technology Management
                </h3>
                <p>Frontend Developer</p>
              </div>
              <p className="experience-summary">
                Financial interfaces, the Market Map, accessibility
                improvements, and internal monitoring tools.
              </p>
            </article>
            <article className="experience-row">
              <div className="experience-date">Apr 2025 – Feb 2026</div>
              <div>
                <h3>Bahman Sabz</h3>
                <p>Frontend Developer</p>
              </div>
              <p className="experience-summary">
                gishe7, cinema management panels, performance improvements, and
                the Bale bot.
              </p>
            </article>
            <article className="experience-row">
              <div className="experience-date">2022 — Apr 2025</div>
              <div>
                <h3>United Techies</h3>
                <p>Frontend Developer</p>
              </div>
              <p className="experience-summary">
                ERP systems, real-time experiences, scalable design systems, and
                customer-engagement products.
              </p>
            </article>
          </div>
        </section>
        <section
          className="contact-section"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="wrap">
            <div className="contact-top">
              <span>Good things start with a conversation.</span>
              <span className="contact-asterisk" aria-hidden="true">
                ✳
              </span>
            </div>
            <h2 id="contact-title">
              Have something
              <br />
              interesting in mind?
            </h2>
            <div className="contact-actions">
              <a className="contact-email" href={`mailto:${email}`}>
                {email}
              </a>
              <button
                className="copy-email"
                onClick={copyEmail}
                aria-label={
                  copied ? "Email address copied" : "Copy email address"
                }
              >
                <svg aria-hidden="true" viewBox="0 0 24 24">
                  <rect x="8" y="8" width="12" height="12" rx="2" />
                  <path d="M15 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h3" />
                </svg>
                <span aria-live="polite">
                  {copied ? "Copied!" : "Copy email"}
                </span>
              </button>
            </div>
            <footer className="site-footer">
              <a className="footer-name" href="#home">
                Niloofar Hajiloo<span>Frontend Developer</span>
              </a>
              <span>Tehran, Iran</span>
              <a href="#home">
                Back to top <span aria-hidden="true">↑</span>
              </a>
            </footer>
          </div>
        </section>
      </main>
    </>
  );
}
