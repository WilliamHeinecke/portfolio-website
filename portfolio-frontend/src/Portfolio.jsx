import React from "react";
import { Mail, Phone, Flag } from "lucide-react";
import "./Portfolio.css";

// lucide-react 1.0 removed brand/logo icons (trademark reasons), so these
// two are small inline SVGs instead of package imports.
const Linkedin = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.15 1.45-2.15 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.38-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z" />
  </svg>
);
const Github = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M12 2C6.48 2 2 6.58 2 12.2c0 4.5 2.87 8.32 6.84 9.67.5.1.68-.22.68-.5 0-.24-.01-1.03-.01-1.87-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.38-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.28 9.28 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .27.18.6.69.5A10.02 10.02 0 0 0 22 12.2C22 6.58 17.52 2 12 2z" />
  </svg>
);

const skills = {
  Languages: [
    "HTML",
    "CSS",
    "JavaScript / TypeScript",
    "SQL",
    "C",
    "C++",
    "Python",
    "R",
  ],
  Frameworks: ["ReactJS", "JEST", "Bootstrap", "Node", "Express", "REST"],
  Software: [
    "VS Code",
    "GitHub",
    "PostgreSQL",
    "MySQL",
    "MongoDB",
    "Wireshark",
    "Linear",
    "RStudio",
    "Figma",
    "VirtualBox",
  ],
};

const experience = [
  {
    role: "Software Engineer Intern",
    org: "Griffiss Institute — 563rd EWS, San Antonio, TX",
    date: "Summer 2024",
    bullets: [
      "Built a React web application with HTML, CSS, and MaterialUI, focused on modular, reusable components.",
      "Wrote unit tests across front end and back end to keep coverage steady through development.",
      "Managed merges and coding cycles collaboratively on GitHub.",
      "Ran with the team through Agile — daily standups, sprints, and retrospectives — using Linear for sprint planning.",
      "Coordinated daily with UI designers and developers over calls, email, and pair programming.",
    ],
  },
  {
    role: "Cybersecurity Intern",
    org: "Griffiss Institute, Rome, NY",
    date: "Summer 2023",
    bullets: [
      "Used LLVM to trace program control flow and surface vulnerabilities.",
      "Worked in a small team to hit milestones and deliver reports and presentations.",
      "Learned security techniques through lectures and hands-on sessions led by field professionals.",
      "Presented research and progress updates weekly.",
    ],
  },
];

const projects = [
  {
    tag: "BUILD 01",
    title: "Delphi Survey Web Application",
    desc: "An application for administering Delphi surveys, built with React, JavaScript, and MySQL, hosted on Google Cloud with Selenium-automated front-end testing.",
    stack: ["React", "JavaScript", "MySQL", "Selenium"],
    link: "",
  },
  {
    tag: "BUILD 02",
    title: "Geo-Spatial Cancer Data Analysis",
    desc: "Analyzed relationships between geospatial factors and cancer rates in Python, with a React interface for exploring the dataset interactively.",
    stack: ["Python", "React", "Data Analysis"],
    link: "",
  },
  {
    tag: "BUILD 03",
    title: "ML CAPTCHA Solver",
    desc: "Trained a TensorFlow classifier to identify prompted objects in images, then used Selenium to solve CAPTCHAs live. Applied image augmentation to lift model accuracy.",
    stack: ["Python", "TensorFlow", "Selenium"],
    link: "",
  },
];

const extras = [
  {
    org: "Cybersecurity Club",
    role: "Member",
    date: "Fall 2024 – Spring 2025",
  },
  { org: "IEEE Club", role: "Treasurer", date: "Fall 2023 – Fall 2024" },
];

const Portfolio = () => {
  return (
    <div className="wh-root">
      <nav className="wh-nav">
        <div className="wh-nav-brand">
          <div className="wh-nav-badge">WH</div>
          <span
            className="wh-mono"
            style={{ fontSize: 12.5, letterSpacing: "0.08em" }}
          >
            WILLIAM HEINECKE
          </span>
        </div>
        <div className="wh-nav-links wh-mono">
          <a href="#builds">Builds</a>
          <a href="#experience">Experience</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="wh-section" id="hero">
        <header className="wh-hero">
          <div className="wh-hero-stripe" aria-hidden="true" />
          <div className="wh-hero-main">
            <h1 className="wh-display wh-name">
              William
              <br />
              Heinecke
            </h1>
            <p className="wh-tagline">
              I build front ends that hold up under real use and back ends that
              don't fall over. CS grad from Washington State — spent time in
              product teams and security research before I ever cared this much
              about cars.
            </p>
          </div>
          <div className="wh-hero-num"></div>
        </header>
      </section>

      <section className="wh-section" id="license">
        <div className="wh-license">
          <div className="wh-license-card">
            <div className="wh-license-badge">3.8</div>
            <div>
              <div className="wh-license-field-label">
                GPA — B.S. COMPUTER SCIENCE
              </div>
              <div className="wh-license-field-value">
                Washington State University
              </div>
            </div>
          </div>
          <div className="wh-license-card">
            <a
              className="wh-license-link"
              href="mailto:williamheineckejr@gmail.com"
            >
              <Mail />
              <div>
                <div className="wh-license-field-label">EMAIL</div>
                <div className="wh-license-field-value">
                  williamheineckejr@gmail.com
                </div>
              </div>
            </a>
          </div>
          <div className="wh-license-card">
            <a className="wh-license-link" href="tel:9077507970">
              <Phone />
              <div>
                <div className="wh-license-field-label">PHONE</div>
                <div className="wh-license-field-value">(907) 750-7970</div>
              </div>
            </a>
          </div>
          <div className="wh-license-card">
            <a
              className="wh-license-link"
              href="https://linkedin.com/in/william-heinecke"
              target="_blank"
              rel="noreferrer"
            >
              <Linkedin />
              <div>
                <div className="wh-license-field-label">LINKEDIN</div>
                <div className="wh-license-field-value">
                  /in/william-heinecke
                </div>
              </div>
            </a>
          </div>
          <div className="wh-license-card">
            <a
              className="wh-license-link"
              href="https://github.com/WilliamHeinecke"
              target="_blank"
              rel="noreferrer"
            >
              <Github />
              <div>
                <div className="wh-license-field-label">GITHUB</div>
                <div className="wh-license-field-value">/WilliamHeinecke</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <section className="wh-section" id="education">
        <div className="wh-section-head">
          {/* <span className="wh-section-flag">SPEC</span> */}
          <h2 className="wh-display wh-section-title">Education</h2>
        </div>
        <div className="wh-edu-card">
          <div>
            <h3 className="wh-edu-school">Washington State University</h3>
            <div className="wh-edu-degree">
              B.S. Computer Science, Minor in Mathematics — Pullman, WA
            </div>
            <div className="wh-course-row">
              {[
                "Web Development",
                "Software Engineering Principles",
                "Advanced Data Structures",
                "Artificial Intelligence",
                "Data Science",
                "Big Data",
              ].map((c) => (
                <span key={c} className="wh-tag">
                  {c}
                </span>
              ))}
            </div>
          </div>
          <div className="wh-edu-gpa">
            <div className="wh-edu-gpa-num">3.8</div>
            <div className="wh-edu-gpa-label">GPA</div>
          </div>
        </div>
      </section>

      <section className="wh-section" id="builds">
        <div className="wh-section-head">
          {/* <span className="wh-section-flag">GARAGE</span> */}
          <h2 className="wh-display wh-section-title">Builds</h2>
        </div>
        <div className="wh-proj-grid">
          {projects.map((p) => (
            <div className="wh-proj-card" key={p.title}>
              <span className="wh-proj-tag wh-mono">{p.tag}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
              <div className="wh-proj-stack">
                {p.stack.map((s) => (
                  <span className="wh-tag" key={s}>
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wh-section" id="experience">
        <div className="wh-section-head">
          {/* <span className="wh-section-flag">ROSTER</span> */}
          <h2 className="wh-display wh-section-title">Experience</h2>
        </div>
        {experience.map((job) => (
          <div className="wh-exp-card" key={job.role + job.date}>
            <div className="wh-exp-head">
              <h3 className="wh-exp-role">{job.role}</h3>
              <div className="wh-exp-meta">{job.date}</div>
            </div>
            <div className="wh-exp-body">
              <div className="wh-exp-org">{job.org}</div>
              <ul className="wh-exp-list">
                {job.bullets.map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </section>

      <section className="wh-section" id="skills">
        <div className="wh-section-head">
          {/* <span className="wh-section-flag">DECALS</span> */}
          <h2 className="wh-display wh-section-title">Skills</h2>
        </div>
        <div className="wh-decal-wrap">
          {Object.entries(skills).map(([group, items], gi) => (
            <div className="wh-decal-group" key={group}>
              <h3>{group}</h3>
              <div className="skill-container">
                {items.map((s, i) => (
                  <span
                    key={s}
                    className={`wh-decal ${(gi + i) % 2 === 0 ? "navy" : "gold"}`}
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="wh-section" id="extras" style={{ paddingTop: 0 }}>
        <div className="wh-section-head">
          {/* <span className="wh-section-flag">CLUB</span> */}
          <h2 className="wh-display wh-section-title">Extracurriculars</h2>
        </div>
        <div className="wh-extra-card">
          {extras.map((e) => (
            <div className="wh-extra-row" key={e.org}>
              <div>
                <div className="wh-extra-org">{e.org}</div>
                <div className="wh-extra-role">{e.role}</div>
              </div>
              <div className="wh-extra-date">{e.date}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="wh-footer" id="contact">
        <div className="wh-footer-inner">
          <h2 className="wh-display wh-footer-title">
            Have a seat open on your team?
          </h2>
          <a className="wh-cta" href="mailto:williamheineckejr@gmail.com">
            <Flag size={16} /> Get in touch
          </a>
          <div className="wh-fine">
            williamheineckejr@gmail.com · (907) 750-7970 · Pullman, WA
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Portfolio;
