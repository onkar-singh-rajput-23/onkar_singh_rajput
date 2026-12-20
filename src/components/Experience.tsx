import { useState } from "react";
import { experiences, education, certifications } from "../data/portfolio";
import Icon from "./Icon";
import SectionHeader from "./SectionHeader";
import "./UI/Experience.css";

// Each job shows its first few bullets; the rest open with "Show more".
const VISIBLE_BULLETS = 3;

const Experience = () => {
  const [expanded, setExpanded] = useState<Record<number, boolean>>({});
  const jobs = experiences.filter((item) => item.kind !== "leadership");
  const leadership = experiences.filter((item) => item.kind === "leadership");

  const toggle = (id: number) =>
    setExpanded((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <section id="experience" className="experience">
      <div className="container">
        <SectionHeader
          index="02"
          label="Experience"
          title={
            <>
              Where I've <span className="gradient-text">worked</span>
            </>
          }
          subtitle="From iOS intern to SDE 1 at ixigo, plus a web internship and campus leadership at IIT Jodhpur."
          action={
            <a
              href="/resume.pdf"
              download="Onkar_Singh_Rajput_Resume.pdf"
              className="btn btn-primary"
            >
              <Icon name="download" size={18} />
              Download Resume
            </a>
          }
        />

        <div className="experience-layout">
          <div className="experience-main">
            <h3 className="experience-heading">
              <Icon name="briefcase" size={22} />
              Work
            </h3>
            <div className="timeline">
              {jobs.map((job) => {
                const isOpen = Boolean(expanded[job.id]);
                const hiddenCount = job.description.length - VISIBLE_BULLETS;
                const bullets = isOpen
                  ? job.description
                  : job.description.slice(0, VISIBLE_BULLETS);
                return (
                  <div key={job.id} className="timeline-item">
                    <div className="timeline-dot" />
                    <div className="timeline-content">
                      <span className="timeline-period">{job.period}</span>
                      <h4>{job.title}</h4>
                      <h5>{job.company}</h5>
                      <ul id={`job-${job.id}-details`}>
                        {bullets.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                      {hiddenCount > 0 && (
                        <button
                          type="button"
                          className="show-more-btn"
                          aria-expanded={isOpen}
                          aria-controls={`job-${job.id}-details`}
                          onClick={() => toggle(job.id)}
                        >
                          {isOpen ? "Show less" : `Show ${hiddenCount} more`}
                        </button>
                      )}
                      {job.technologies && (
                        <div className="job-tech">
                          {job.technologies.map((tech) => (
                            <span key={tech} className="tech-tag">
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <aside className="experience-side">
            <div className="side-card">
              <h3 className="experience-heading">
                <Icon name="graduationCap" size={20} />
                Education
              </h3>
              {education.map((item) => (
                <div key={item.id} className="side-item">
                  <h4>{item.degree}</h4>
                  <p className="side-meta">
                    {item.institution} · {item.period}
                  </p>
                  {item.description && (
                    <p className="side-note">{item.description}</p>
                  )}
                </div>
              ))}
            </div>

            <div className="side-card">
              <h3 className="experience-heading">
                <Icon name="users" size={20} />
                Leadership
              </h3>
              {leadership.map((item) => (
                <div key={item.id} className="side-item">
                  <h4>{item.title}</h4>
                  <p className="side-meta">
                    {item.company} · {item.period}
                  </p>
                </div>
              ))}
            </div>

            <div className="side-card">
              <h3 className="experience-heading">
                <Icon name="award" size={20} />
                Certificates
              </h3>
              {certifications.map((item) => (
                <div key={item.id} className="side-item">
                  <h4>{item.name}</h4>
                  <p className="side-meta">
                    {item.issuer} · {item.date}
                  </p>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default Experience;
