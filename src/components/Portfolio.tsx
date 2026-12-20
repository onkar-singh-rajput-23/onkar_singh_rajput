import type { CSSProperties } from "react";
import { projects } from "../data/portfolio";
import type { Project } from "../types";
import HotelsFunnel from "./HotelsFunnel";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import "./UI/Portfolio.css";

const GitHubIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
  </svg>
);

// A drawn iPhone. It shows the project's real app screens, cycling, when it
// has them, otherwise a generic app layout in the project's colours.
const PhoneMock = ({ project }: { project: Project }) => (
  <div className="phone" aria-hidden="true">
    <div className="phone-screen">
      <span className="phone-island" />
      {project.screens ? (
        <div className="phone-cycle">
          {project.screens.map((screen, i) => (
            <img
              key={screen}
              src={screen}
              alt=""
              width={460}
              height={1000}
              loading="lazy"
              decoding="async"
              style={{ "--i": i } as CSSProperties}
            />
          ))}
        </div>
      ) : project.image ? (
        <img src={project.image} alt="" loading="lazy" />
      ) : (
        <>
          <div className="phone-app-header">
            <span className="phone-app-icon">
              <Icon name={project.icon ?? "briefcase"} size={22} />
            </span>
            <span className="phone-lines">
              <i />
              <i />
            </span>
          </div>
          <span className="phone-search" />
          {[0, 1, 2].map((row) => (
            <div key={row} className="phone-card">
              <span className="phone-thumb" />
              <span className="phone-lines">
                <i />
                <i />
              </span>
            </div>
          ))}
          <div className="phone-tabbar">
            <i />
            <i />
            <i />
            <i />
          </div>
        </>
      )}
    </div>
  </div>
);

const Portfolio = () => {
  const featured = projects.filter((project) => project.featured);
  const more = projects.filter((project) => !project.featured);

  return (
    <section id="work" className="portfolio">
      <div className="container">
        <SectionHeader
          index="01"
          label="Work"
          title={
            <>
              Selected <span className="gradient-text">work</span>
            </>
          }
          subtitle="Production iOS features I built at ixigo, followed by side projects."
        />

        <div className="case-list">
          {featured.map((project, i) => {
            const [accentA, accentB] = project.accent ?? ["#4f46e5", "#db2777"];
            const chips = project.metrics?.slice(0, 2) ?? [];
            return (
              <article
                key={project.id}
                className="case"
                style={
                  {
                    "--accent-a": accentA,
                    "--accent-b": accentB,
                  } as CSSProperties
                }
              >
                {project.demo === "hotels-funnel" ? (
                  <div className="case-visual case-visual--demo">
                    <HotelsFunnel />
                  </div>
                ) : (
                  <div className="case-visual">
                    <PhoneMock project={project} />
                    {chips.map((chip, chipIndex) => (
                      <span
                        key={chip.label}
                        className={`case-chip case-chip--${chipIndex === 0 ? "a" : "b"}`}
                      >
                        <strong>{chip.value}</strong>
                        {chip.label}
                      </span>
                    ))}
                  </div>
                )}

                <div className="case-body">
                  <p className="case-eyebrow">
                    {String(i + 1).padStart(2, "0")} · ixigo · Production
                  </p>
                  <h3>{project.title}</h3>
                  <p className="case-description">{project.description}</p>
                  <div className="project-tech">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                  {project.metrics && (
                    <dl className="case-metrics">
                      {project.metrics.map((metric) => (
                        <div key={metric.label}>
                          <dt>{metric.label}</dt>
                          <dd>{metric.value}</dd>
                        </div>
                      ))}
                    </dl>
                  )}
                </div>
              </article>
            );
          })}
        </div>

        <h3 className="more-projects-title">More projects</h3>
        <div className="more-projects-grid">
          {more.map((project) => (
            <article key={project.id} className="mini-project">
              {project.image && (
                <div className="mini-project-media">
                  <img src={project.image} alt="" loading="lazy" />
                </div>
              )}
              <div className="mini-project-body">
                <h4>{project.title}</h4>
                <p>{project.description}</p>
                <div className="project-tech">
                  {project.technologies.slice(0, 4).map((tech) => (
                    <span key={tech} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="project-link"
                  >
                    <GitHubIcon />
                    View code
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
