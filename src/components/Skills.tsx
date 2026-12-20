import { useMemo, useState } from "react";
import type { CSSProperties } from "react";
import { skills, projects, experiences } from "../data/portfolio";
import type { Skill } from "../types";
import SectionHeader from "./SectionHeader";
import "./UI/Skills.css";

type Filter = "all" | Skill["category"];

const GROUPS: { id: Filter; label: string; color: string }[] = [
  { id: "all", label: "All", color: "#818cf8" },
  { id: "iOS", label: "iOS", color: "#f97316" },
  { id: "frontend", label: "Web", color: "#0ea5e9" },
  { id: "backend", label: "Backend & Data", color: "#10b981" },
  { id: "AI and Machine Learning", label: "AI & ML", color: "#a855f7" },
  { id: "tools", label: "Tools", color: "#eab308" },
  { id: "soft", label: "Soft skills", color: "#ec4899" },
];

const colorFor = (category: Skill["category"]) =>
  GROUPS.find((group) => group.id === category)?.color ?? "#818cf8";

const INITIAL_ALL = 12;

// "React.js" and "React" should match, so names are compared loosely.
const normalize = (name: string) =>
  name
    .toLowerCase()
    .replace(/\.js$/, "")
    .replace(/[^a-z0-9+#]/g, "");

const shortProject = (title: string) => title.split(":")[0];
const shortRole = (title: string, company: string) =>
  `${title
    .replace("Software Development Engineer 1", "SDE 1")
    .replace("Software Development Intern", "Intern")} · ${company.split(/[,(]/)[0].trim()}`;

// A language counts wherever a framework written in it was used.
const IMPLIED_BY: Record<string, string[]> = {
  swift: ["swiftui", "uikit", "swiftconcurrency", "xcuitest", "combine"],
  javascript: ["react", "next", "node", "express"],
};

// Where each skill was used, read from the projects and jobs on this site.
const usageFor = (skill: Skill) => {
  const names = skill.name.split("/").map(normalize).filter(Boolean);
  const keys = names.flatMap((name) => [name, ...(IMPLIED_BY[name] ?? [])]);
  const uses = (tech: string[] = []) =>
    tech.some((t) => keys.includes(normalize(t)));
  return [
    ...experiences
      .filter((job) => job.kind !== "leadership" && uses(job.technologies))
      .map((job) => shortRole(job.title, job.company)),
    ...projects
      .filter((project) => uses(project.technologies))
      .map((project) => shortProject(project.title)),
  ];
};

const monogram = (name: string) => {
  const words = name.replace(/[^A-Za-z0-9+# ]/g, " ").split(/\s+/).filter(Boolean);
  return words.length > 1
    ? (words[0][0] + words[1][0]).toUpperCase()
    : name.slice(0, 2);
};

const Skills = () => {
  const [filter, setFilter] = useState<Filter>("all");
  const [showAll, setShowAll] = useState(false);

  const enriched = useMemo(
    () => skills.map((skill) => ({ ...skill, usedIn: usageFor(skill) })),
    [],
  );
  const maxUses = Math.max(1, ...enriched.map((skill) => skill.usedIn.length));

  const filtered = enriched
    .filter((skill) => filter === "all" || skill.category === filter)
    .sort((a, b) => b.usedIn.length - a.usedIn.length);
  const limited = filter === "all" && !showAll;
  const visible = limited ? filtered.slice(0, INITIAL_ALL) : filtered;

  const countFor = (id: Filter) =>
    id === "all" ? skills.length : skills.filter((s) => s.category === id).length;

  return (
    <section id="skills" className="skills">
      <div className="container">
        <SectionHeader
          index="03"
          label="Skills"
          title={
            <>
              My <span className="gradient-text">toolkit</span>
            </>
          }
          subtitle="Filter by area. Each bar shows how many of my projects and roles on this site used that skill; hover or tap a tile to see where."
        />

        <div className="skill-filters" role="group" aria-label="Filter skills">
          {GROUPS.map((group) => (
            <button
              key={group.id}
              type="button"
              className={`skill-filter${filter === group.id ? " active" : ""}`}
              style={{ "--cat": group.color } as CSSProperties}
              aria-pressed={filter === group.id}
              onClick={() => {
                setFilter(group.id);
                setShowAll(false);
              }}
            >
              {group.label}
              <span className="skill-filter-count">{countFor(group.id)}</span>
            </button>
          ))}
        </div>

        <ul className="skill-grid" key={filter}>
          {visible.map((skill, index) => {
            const uses = skill.usedIn.length;
            return (
              <li
                key={skill.name}
                className="skill-tile"
                tabIndex={uses ? 0 : undefined}
                style={
                  {
                    "--cat": colorFor(skill.category),
                    "--fill": `${(uses / maxUses) * 100}%`,
                    "--delay": `${Math.min(index, 12) * 30}ms`,
                  } as CSSProperties
                }
              >
                <span className="skill-badge" aria-hidden="true">
                  {monogram(skill.name)}
                </span>
                <span className="skill-text">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-uses">
                    {uses
                      ? `Used in ${uses} ${uses === 1 ? "place" : "places"}`
                      : "On my resume"}
                  </span>
                  {uses > 0 && (
                    <span className="skill-meter" aria-hidden="true">
                      <span />
                    </span>
                  )}
                </span>
                {uses > 0 && (
                  <span className="skill-popover" role="tooltip">
                    {skill.usedIn.join(" · ")}
                  </span>
                )}
              </li>
            );
          })}
        </ul>

        {filter === "all" && filtered.length > INITIAL_ALL && (
          <div className="skill-more">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll
                ? "Show fewer"
                : `Show all ${filtered.length} skills`}
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Skills;
