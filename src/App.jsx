import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  BarChart3,
  Github,
  Linkedin,
  Menu,
  Send,
  X
} from "lucide-react";

const profile = {
  name: "Gargi Thipase",
  headline: "Data Analyst",
  location: "Pune, Maharashtra, India",
  linkedin: "https://www.linkedin.com/in/gargithipase/",
  github: "https://github.com/gargi0429"
};

const skills = [
  {
    title: "BI & Visualization",
    items: ["Power BI", "Tableau", "DAX", "Power Query", "Data Modeling", "Advanced Excel"]
  },
  {
    title: "Programming & Databases",
    items: ["SQL", "Python", "Pandas", "NumPy", "Matplotlib", "MySQL", "MongoDB"]
  },
  {
    title: "Data Analysis",
    items: ["Data Cleaning", "EDA", "Statistical Analysis", "A/B Testing", "KPI Tracking", "Cohort Analysis"]
  },
  {
    title: "AI / Generative AI",
    items: ["Machine Learning", "Prompt Engineering", "RAG", "NLP Fundamentals", "Scikit-learn"]
  }
];

const projects = [
  {
    title: "Healthcare Analytics",
    category: "Healthcare",
    tools: ["MySQL", "SQL", "Power BI", "Excel"],
    problem: "Analyze patient visits, diagnoses, treatments, laboratory results and healthcare costs.",
    work: [
      "Validated core healthcare tables and row counts.",
      "Used SQL aggregations, joins and analytical views.",
      "Developed KPI-oriented analysis for patient and treatment activity."
    ],
    impact: "Turns operational healthcare data into clear performance and cost insights.",
    github: "https://github.com/gargi0429"
  },
  {
    title: "Olist E-Commerce Analytics",
    category: "E-commerce",
    tools: ["SQL", "Power BI", "Tableau"],
    problem: "Understand customer behavior, delivery performance, sales and payment trends.",
    work: [
      "Analyzed sales and customer-level patterns.",
      "Studied delivery performance and review behavior.",
      "Created dashboard-ready KPIs and business views."
    ],
    impact: "Supports faster identification of sales, customer and delivery trends.",
    github: "https://github.com/gargi0429"
  },
  {
    title: "Retail Sales & Churn Insights",
    category: "Retail",
    tools: ["Python", "SQL", "GenAI"],
    problem: "Identify customer segments and factors associated with churn.",
    work: [
      "Cleaned and explored customer and sales data.",
      "Used Python and SQL for segmentation and analysis.",
      "Translated patterns into retention-oriented recommendations."
    ],
    impact: "Demonstrates an end-to-end workflow from raw data to business recommendations.",
    github: "https://github.com/gargi0429"
  },
  {
    title: "JuriSynth — AI for Legal Clarity",
    category: "AI / NLP",
    tools: ["RAG", "Legal-BERT", "FAISS"],
    problem: "Make dense legal documents easier to search, retrieve and understand.",
    work: [
      "Applied retrieval-augmented generation concepts.",
      "Used semantic retrieval to ground responses in source text.",
      "Focused on context-aware document summarization."
    ],
    impact: "Demonstrates applied AI/NLP skills alongside the core analytics profile.",
    github: "https://github.com/gargi0429"
  }
];

const experience = [
  {
    role: "Data Analyst — Healthcare Analytics",
    org: "AI Variant",
    period: "Aug 2026 – Ongoing",
    point: "Working with healthcare analytics covering patient admissions, treatment outcomes and hospital resource utilization."
  },
  {
    role: "Data Analyst — E-Commerce Analytics",
    org: "AI Variant",
    period: "May 2026 – Aug 2026",
    point: "Worked on an Olist analytics solution across SQL, Excel, Power BI and Tableau."
  },
  {
    role: "Scholar Trainee",
    org: "Wipro",
    period: "Oct 2022 – Feb 2023",
    point: "Supported project activities and documentation in a corporate IT environment."
  }
];

const certifications = [
  {
    name: "Data Analyst — Gold, 79%",
    issuer: "NASSCOM FutureSkills Prime",
    date: "Aug 2026",
    id: "FSP/2026/8/10369724"
  },
  {
    name: "Internship — Data Analyst",
    issuer: "AI Variant",
    date: "2026",
    id: "AIV/25-26/Q3/08/19589"
  },
  {
    name: "Python Programming",
    issuer: "Coursera & Udemy",
    date: "",
    id: ""
  }
];

const navItems = ["About", "Skills", "Projects", "Experience", "Certifications", "Contact"];

function Section({ id, number, title, children, muted = false }) {
  return (
    <section id={id} className={`section ${muted ? "section-muted" : ""}`}>
      <div className="container">
        <div className="section-heading">
          <span className="section-number">{number}</span>
          <h2>{title}</h2>
        </div>
        {children}
      </div>
    </section>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <div className="container nav-inner">
          <a className="brand" href="#top" onClick={closeMenu}>
            <span className="brand-mark">GT</span>
            Gargi Thipase
          </a>

          <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
            {navItems.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>
                {item}
              </a>
            ))}
          </nav>

          <div className="nav-cta">
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin size={17} />
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github size={17} />
            </a>
          </div>

          <button
            className="menu-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((value) => !value)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy-wrap">
              <div className="eyebrow">
                <span className="pulse-dot" />
                Data Analyst · Analytics · BI
              </div>

              <p className="hero-kicker">PYTHON / SQL / EXCEL / POWER BI / TABLEAU</p>

              <h1>
                Data that
                <span className="hero-accent"> tells a story.</span>
              </h1>

              <p className="hero-copy">
                I transform raw datasets into structured analysis, interactive
                dashboards and business insights — combining analytical thinking
                with practical tools across the modern data stack.
              </p>

              <div className="hero-actions">
                <a className="button button-dark" href="#projects">
                  Explore Projects <ArrowRight size={16} />
                </a>
                <a className="button button-glass" href={profile.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={15} />
                </a>
              </div>

              <div className="hero-meta">
                <span>{profile.location}</span>
                <span className="meta-line" />
                <span>Open to opportunities</span>
              </div>
            </div>

            <div className="hero-visual">
              <div className="visual-orbit orbit-one" />
              <div className="visual-orbit orbit-two" />
              <div className="data-panel">
                <div className="panel-head">
                  <div>
                    <span className="panel-overline">ANALYTICS / 01</span>
                    <strong>Insight Engine</strong>
                  </div>
                  <BarChart3 size={20} />
                </div>

                <div className="chart">
                  <div className="chart-grid">
                    {[1, 2, 3, 4].map((line) => <span key={line} />)}
                  </div>
                  <svg viewBox="0 0 420 150" preserveAspectRatio="none" className="line-chart">
                    <path d="M0,125 C45,120 55,85 92,94 S145,110 176,72 S225,80 257,51 S302,70 332,30 S382,54 420,14" />
                    <circle cx="332" cy="30" r="5" />
                  </svg>
                  <div className="chart-labels">
                    <span>JAN</span><span>MAR</span><span>MAY</span><span>JUL</span><span>SEP</span>
                  </div>
                </div>

                <div className="dashboard-metrics">
                  <div>
                    <span>DATA</span>
                    <strong>01</strong>
                    <small>Raw → Insight</small>
                  </div>
                  <div>
                    <span>TOOLS</span>
                    <strong>05</strong>
                    <small>Core analytics</small>
                  </div>
                  <div>
                    <span>FOCUS</span>
                    <strong>BI</strong>
                    <small>Decision support</small>
                  </div>
                </div>
              </div>

              <div className="floating-chip chip-one">SQL <span>↗</span></div>
              <div className="floating-chip chip-two">POWER BI <span>•</span></div>
              <div className="floating-chip chip-three">PYTHON <span>↗</span></div>
            </div>
          </div>
        </section>

        <Section id="about" number="01" title="About" muted>
          <div className="about-grid">
            <div className="about-lead">
              <span className="eyebrow small">PROFILE</span>
              <p>
                I build analytical solutions that make complex data easier to
                understand, explore and act on.
              </p>
            </div>
            <div className="about-copy">
              <p>
                Final-year B.Tech Computer Science Engineering student with
                hands-on internship experience in data analytics across
                e-commerce and healthcare domains.
              </p>
              <p>
                My workflow spans data cleaning, transformation, SQL analysis,
                Python exploration, dashboard development and business reporting.
              </p>
              <div className="mini-stats">
                <div><strong>SQL</strong><span>Query & analysis</span></div>
                <div><strong>PYTHON</strong><span>EDA & automation</span></div>
                <div><strong>BI</strong><span>Dashboards & KPIs</span></div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="skills" number="02" title="Skills">
          <div className="skill-grid">
            {skills.map((group, index) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-top">
                  <span className="skill-index">0{index + 1}</span>
                  <BarChart3 size={18} />
                </div>
                <h3>{group.title}</h3>
                <div className="skill-tags">
                  {group.items.map((skill) => <span key={skill}>{skill}</span>)}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="projects" number="03" title="Featured Projects" muted>
          <div className="project-grid">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-top">
                  <span className="project-number">0{index + 1}</span>
                  <span className="project-category">{project.category}</span>
                </div>
                <div className="project-visual">
                  <div className="project-bars">
                    {[35, 55, 43, 75, 62, 88].map((height, i) => (
                      <span key={i} style={{ height: `${height}%` }} className={i === 5 ? "active" : ""} />
                    ))}
                  </div>
                  <div className="project-scan" />
                </div>
                <h3>{project.title}</h3>
                <p className="project-problem">{project.problem}</p>
                <div className="tool-tags">
                  {project.tools.map((tool) => <span key={tool}>{tool}</span>)}
                </div>
                <button className="project-link" type="button" onClick={() => setActiveProject(project)}>
                  View analysis <ArrowUpRight size={15} />
                </button>
              </article>
            ))}
          </div>

          <div className="practice-banner">
            <div>
              <span className="banner-label">ANALYTICAL PRACTICE</span>
              <h3>SQL + Python problem solving</h3>
              <p>Joins, CTEs, window functions, CASE statements, aggregations and data manipulation.</p>
            </div>
            <a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">
              View GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </Section>

        <Section id="experience" number="04" title="Experience">
          <div className="timeline">
            <div className="timeline-line" />
            {experience.map((job, index) => (
              <article className="timeline-item" key={`${job.org}-${job.role}`}>
                <div className="timeline-node">
                  <span>{String(index + 1).padStart(2, "0")}</span>
                </div>
                <div className="timeline-card">
                  <div className="timeline-card-top">
                    <span className="timeline-org">{job.org}</span>
                    <time>{job.period}</time>
                  </div>
                  <h3>{job.role}</h3>
                  <p>{job.point}</p>
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="certifications" number="05" title="Certifications" muted>
          <div className="cert-list">
            {certifications.map((cert, index) => (
              <article className="cert-item" key={cert.name}>
                <div className="cert-icon"><BadgeCheck size={20} /></div>
                <div className="cert-index">0{index + 1}</div>
                <div className="cert-main">
                  <h3>{cert.name}</h3>
                  <p>{cert.issuer}</p>
                </div>
                <div className="cert-meta">
                  {cert.date && <span>{cert.date}</span>}
                  {cert.id && <small>ID: {cert.id}</small>}
                </div>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" number="06" title="Let&apos;s Connect">
          <div className="contact-panel">
            <div>
              <span className="eyebrow small">NEXT STEP</span>
              <p className="contact-heading">
                Let&apos;s turn data into something useful.
              </p>
              <p className="contact-copy">
                I&apos;m open to Data Analyst and related fresher opportunities.
                Connect with me through LinkedIn or explore my work on GitHub.
              </p>
              <div className="contact-buttons">
                <a className="button button-dark" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Linkedin size={16} /> LinkedIn <ArrowUpRight size={15} />
                </a>
                <a className="button button-outline" href={profile.github} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub <ArrowUpRight size={15} />
                </a>
              </div>
            </div>

            <div className="contact-orb">
              <div className="orb-ring ring-a" />
              <div className="orb-ring ring-b" />
              <div className="orb-core">GT</div>
              <span className="orb-label label-a">DATA</span>
              <span className="orb-label label-b">INSIGHT</span>
              <span className="orb-label label-c">IMPACT</span>
            </div>
          </div>
        </Section>
      </main>

      <footer className="footer">
        <div className="container footer-inner">
          <div>
            <strong>{profile.name}</strong>
            <span>Data Analyst</span>
          </div>
          <div className="footer-tools">Python · SQL · Excel · Power BI · Tableau</div>
          <div className="footer-right">
            <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
            <span>© 2026 Gargi Thipase</span>
          </div>
        </div>
      </footer>

      {activeProject && (
        <div className="modal-backdrop" onClick={() => setActiveProject(null)}>
          <div className="project-modal" onClick={(event) => event.stopPropagation()}>
            <button className="modal-close" type="button" onClick={() => setActiveProject(null)} aria-label="Close project details">
              <X size={20} />
            </button>
            <span className="project-category">{activeProject.category}</span>
            <h2>{activeProject.title}</h2>
            <p className="modal-problem">{activeProject.problem}</p>
            <div className="tool-tags">
              {activeProject.tools.map((tool) => <span key={tool}>{tool}</span>)}
            </div>
            <div className="modal-section">
              <span>ANALYSIS</span>
              <ul>
                {activeProject.work.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="modal-outcome">
              <strong>Outcome</strong>
              <p>{activeProject.impact}</p>
            </div>
            <a className="button button-dark" href={activeProject.github} target="_blank" rel="noreferrer">
              Open GitHub <ArrowUpRight size={15} />
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
