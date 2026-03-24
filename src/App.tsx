import SquircleCard from "./SquircleCard";
import CoffeeCard from "./CoffeeCard";
import "./App.css";

function App() {
  return (
    <div className="bento-container">
      <div className="bento-grid">
        {/* Hero */}
        <SquircleCard className="card-hero">
          <div className="card-inner hero-inner">
            <h1 className="hero-name">
              Conor
              <br />
              McManamon
            </h1>
            <p className="hero-subtitle">Software Developer</p>
          </div>
        </SquircleCard>

        {/* Coffee */}
        <SquircleCard className="card-photo">
          <div className="card-inner coffee-inner">
            <CoffeeCard />
          </div>
        </SquircleCard>

        {/* About */}
        <SquircleCard className="card-about">
          <div className="card-inner">
            <span className="label">About</span>
            <p className="about-text">
              Career switcher who thrives in ambiguity. From NASA intern to
              medical device engineer to full-stack developer.
            </p>
            <p className="about-text" style={{ marginTop: 12 }}>
              I love the 0&rarr;1 phase&mdash;the moment of creation when nobody
              knows the answer yet.
            </p>
          </div>
        </SquircleCard>

        {/* Experience */}
        <SquircleCard className="card-experience">
          <div className="card-inner">
            <span className="label">Experience</span>
            <div className="exp-list">
              <div className="exp-item">
                <div className="exp-header">
                  <span className="exp-company">Fractal Tech</span>
                  <span className="exp-date">2025</span>
                </div>
                <p className="exp-role">
                  Software engineering accelerator, NYC
                </p>
              </div>
              <div className="exp-item">
                <div className="exp-header">
                  <span className="exp-company">Agulus</span>
                  <span className="exp-date">2023 &ndash; 2025</span>
                </div>
                <p className="exp-role">
                  Full-stack engineer. C#, Azure, monorepo architecture.
                </p>
              </div>
              <div className="exp-item">
                <div className="exp-header">
                  <span className="exp-company">TTi / Ryobi &rarr; J&J</span>
                  <span className="exp-date">2018 &ndash; 2022</span>
                </div>
                <p className="exp-role">
                  Quality engineer. Prototype to production to acquisition.
                </p>
              </div>
            </div>
          </div>
        </SquircleCard>

        {/* Project 1 */}
        <SquircleCard className="card-project1">
          <a
            href="https://github.com/flatspider/harbor-watch"
            target="_blank"
            rel="noopener noreferrer"
            className="card-inner project-inner project-link-wrapper"
          >
            <span className="label">Project</span>
            <h2 className="project-name">Harbor Watch</h2>
            <p className="project-desc">
              Real-time animated visualization of New York Harbor with live AIS
              ship tracking.
            </p>
            <span className="project-link">View project &rarr;</span>
          </a>
        </SquircleCard>

        {/* Project 2 */}
        <SquircleCard className="card-project2">
          <a
            href="https://github.com/flatspider/bauhaus-bus"
            target="_blank"
            rel="noopener noreferrer"
            className="card-inner project-inner project-link-wrapper"
          >
            <span className="label">Project</span>
            <h2 className="project-name">Bauhaus Bus</h2>
            <p className="project-desc">
              NYC transit app with real-time bus arrivals and Bauhaus-inspired
              design.
            </p>
            <span className="project-link">View project &rarr;</span>
          </a>
        </SquircleCard>

        {/* Skills */}
        <SquircleCard className="card-skills">
          <div className="card-inner">
            <span className="label">Skills</span>
            <div className="skills-grid">
              {[
                "React",
                "TypeScript",
                "C#",
                "Azure",
                "Python",
                "Django",
                "Git",
                "CI/CD",
              ].map((skill) => (
                <span key={skill} className="skill-pill">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </SquircleCard>

        {/* Education */}
        <SquircleCard className="card-education">
          <div className="card-inner">
            <span className="label">Education</span>
            <div className="edu-list">
              <div className="edu-item">
                <span className="edu-school">Penn State</span>
                <span className="edu-degree">BS, Economics</span>
              </div>
              <div className="edu-item">
                <span className="edu-school">Carolina Code School</span>
                <span className="edu-degree">Full-Stack Development</span>
              </div>
            </div>
          </div>
        </SquircleCard>

        {/* Interests */}
        <SquircleCard className="card-interests">
          <div className="card-inner">
            <span className="label">Interests</span>
            <p className="interests-text">
              Historical fiction, standup comedy, hosting parties, The Atlantic,
              provocative political essays.
            </p>
          </div>
        </SquircleCard>

        {/* Contact */}
        <SquircleCard className="card-contact">
          <div className="card-inner contact-inner">
            <span className="label">Contact</span>
            <div className="contact-links">
              <a
                href="https://github.com/flatspider"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
                aria-label="GitHub"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="22"
                  height="22"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/in/conor-s-mcmanamon/"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
                aria-label="LinkedIn"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  width="22"
                  height="22"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
              <a
                href="mailto:c.s.mcmanamon@gmail.com"
                className="contact-link"
                aria-label="Email"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  width="22"
                  height="22"
                >
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M22 4L12 13 2 4" />
                </svg>
              </a>
            </div>
          </div>
        </SquircleCard>
      </div>
    </div>
  );
}

export default App;
