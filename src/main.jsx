import React from "react";
import { createRoot } from "react-dom/client";
import "./styles.css";

const projects = [
  {
    number: "01",
    title: "Music Genre Analysis",
    description:
      "Analyzed roughly 200,000 songs to trace how lyrical diversity changed across decades—from a 1920s peak to a renewed rise alongside rap in the 1980s.",
    tags: ["Python", "Text Analysis", "Data Visualization"],
    accent: "blue",
  },
  {
    number: "02",
    title: "Real Estate Market Analysis",
    description:
      "Compared rent, availability, and growth across major U.S. commercial real estate markets, identifying Florida as an area with strong growth potential.",
    tags: ["R", "Market Analysis", "Visualization"],
    accent: "gold",
  },
  {
    number: "03",
    title: "LegalServe",
    description:
      "Contributed to a legal technology project built on the Cloudable AI platform, focused on making legal information and services easier to access.",
    tags: ["AI", "Legal Tech", "Product"],
    accent: "violet",
  },
  {
    number: "04",
    title: "Housing Price Prediction",
    description:
      "Built a regression model to estimate home prices from property characteristics and translate model output into understandable market insights.",
    tags: ["Python", "scikit-learn", "Regression"],
    accent: "green",
  },
];

const experience = [
  [
    "Pool Security",
    "The Lewis Group of Companies",
    "Verified resident and guest access while maintaining a safe, welcoming pool environment.",
  ],
  [
    "Concessions Team Member",
    "Golden 1 Center",
    "Served guests during Sacramento Kings games, concerts, and major events in a high-volume setting.",
  ],
  [
    "Lead Generator",
    "Pauler Solar",
    "Generated residential solar leads through direct outreach and personal networking.",
  ],
  [
    "Clean Energy Ambassador",
    "Sunrun",
    "Explained the financial and environmental value of residential solar at Costco and Home Depot, frequently ranking among the team's strongest lead generators.",
  ],
  [
    "Cashier",
    "Safeway",
    "Delivered friendly service and built strong relationships with regular customers.",
  ],
  [
    "Program Liaison",
    "Avenue E",
    "Supported a UC Davis and community-college partnership helping STEM students transfer to four-year universities. Directed Los Rios operations, organized industry field trips, and helped increase program enrollment by 28%.",
  ],
  [
    "Front Desk Representative",
    "Comfort Suites",
    "Managed front desk operations independently during most shifts and anticipated demand during busy periods, helping reduce check-in wait times by up to 37%.",
  ],
];

const skills = [
  "Python",
  "R",
  "SQL",
  "JavaScript",
  "pandas",
  "NumPy",
  "scikit-learn",
  "Tableau",
  "Excel",
  "Statistical Analysis",
  "Data Visualization",
  "Financial Analysis",
];

const Arrow = () => <span aria-hidden="true">↗</span>;

function App() {
  return (
    <main>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Pavan Sah, home">
          PS<span>.</span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#contact">Contact</a>
        </nav>

        <a className="nav-cta" href="#contact">
          Let's talk <Arrow />
        </a>

        <details className="mobile-nav">
          <summary aria-label="Open navigation">Menu</summary>
          <div>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>
        </details>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> Data · Business · Ideas
          </p>

          <h1>
            I turn complex
            <br />
            questions into
            <br />
            <em>clear decisions.</em>
          </h1>

          <p className="hero-intro">
            I'm Pavan Sah, a UCLA Statistics &amp; Data Science graduate
            interested in analytics, finance, real estate, clean energy, and
            entrepreneurship.
          </p>

          <div className="hero-actions">
            <a className="button primary" href="#projects">
              Explore my work <Arrow />
            </a>

            <a
              className="button secondary"
              href="/Pavan-Sah-Resume.pdf"
              download
            >
              Download résumé <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-card">
            <img
              className="portrait-photo"
              src="/pavan-sah-headshot.png"
              alt="Pavan Sah wearing a navy suit and tie"
            />
          </div>

          <div className="status-card">
            <span /> Open to opportunities
          </div>

          <div className="location-card">
            <small>BASED IN</small>
            <strong>California</strong>
          </div>
        </div>
      </section>

      <section className="marquee" aria-label="Areas of interest">
        <div>
          ANALYTICS <span>✦</span> FINANCE <span>✦</span> REAL ESTATE{" "}
          <span>✦</span> CLEAN ENERGY <span>✦</span> ENTREPRENEURSHIP
        </div>
      </section>

      <section className="about section" id="about">
        <div className="section-label">01 / ABOUT</div>

        <div className="about-main">
          <h2>
            Curious by nature.
            <br />
            <em>Analytical by training.</em>
          </h2>

          <div className="about-copy">
            <p>
              I'm a UCLA graduate whose interests sit at the intersection of
              data, business, finance, real estate, and clean energy.
            </p>

            <p>
              I enjoy analyzing markets, exploring new business ideas, and
              using data to turn complicated questions into practical next
              steps.
            </p>
          </div>
        </div>

        <div className="skills" aria-label="Skills">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="projects section" id="projects">
        <div className="section-heading">
          <div className="section-label">02 / SELECTED WORK</div>

          <h2>
            Projects with a
            <br />
            <em>point of view.</em>
          </h2>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <article
              className={`project-card ${project.accent}`}
              key={project.title}
            >
              <div className="project-top">
                <span>{project.number}</span>
                <span className="project-arrow">↗</span>
              </div>

              <div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>

                <div className="tag-list">
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="experience section" id="experience">
        <div className="section-heading">
          <div className="section-label">03 / EXPERIENCE</div>

          <h2>
            Built through
            <br />
            <em>real conversations.</em>
          </h2>
        </div>

        <div className="timeline">
          {experience.map(([role, company, description]) => (
            <article key={`${company}-${role}`}>
              <div>
                <h3>{role}</h3>
                <p className="company">{company}</p>
              </div>

              <p className="description">{description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="education section" id="education">
        <div className="section-label">04 / EDUCATION</div>

        <div className="degree primary-degree">
          <div>
            <h2>
              University of California,
              <br />
              Los Angeles
            </h2>
          </div>

          <p>
            Bachelor's Degree
            <br />
            <strong>Statistics &amp; Data Science</strong>
          </p>
        </div>

        <div className="degree">
          <div>
            <h3>Sacramento City College</h3>
          </div>

          <p>
            Associate Degree
            <br />
            <strong>Economics</strong>
          </p>
        </div>
      </section>

      <section className="contact section" id="contact">
        <p className="eyebrow">
          <span /> HAVE A QUESTION OR AN IDEA?
        </p>

        <h2>
          Let's make something
          <br />
          <em>worth talking about.</em>
        </h2>

        <p>
          I'm interested in opportunities involving analytics, finance, real
          estate, clean energy, startups, and business strategy.
        </p>

        <a className="email-link" href="mailto:pavsah1122@gmail.com">
          pavsah1122@gmail.com <Arrow />
        </a>

        <div className="social-links">
          <a
            href="https://www.linkedin.com/in/pavan-sah/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <Arrow />
          </a>

          <a
            href="https://github.com/Gititdone12"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub <Arrow />
          </a>

          <a href="/Pavan-Sah-Resume.pdf" download>
            Résumé <span aria-hidden="true">↓</span>
          </a>
        </div>
      </section>

      <footer>
        <a className="wordmark" href="#top">
          PS<span>.</span>
        </a>

        <p>© {new Date().getFullYear()} Pavan Sah</p>

        <a href="#top">Back to top ↑</a>
      </footer>
    </main>
  );
}

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
