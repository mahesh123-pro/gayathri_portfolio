"use client";
import { useState } from "react";
import {
  Cloud,
  Code2,
  Database,
  GitBranch,
  Layers,
  Radio,
  Smartphone,
  Terminal,
} from "lucide-react";
import { skillFilters, skillGroups, type SkillFilter } from "@/data/skills";
const icons = [Terminal, Layers, Code2, Database, Cloud, GitBranch, Smartphone, Radio];
export function SkillsGrid() {
  const [filter, setFilter] = useState<SkillFilter>("All");
  return (
    <div>
      <div className="skill-filters" role="group" aria-label="Filter technical skills">
        {skillFilters.map((item) => (
          <button
            key={item}
            aria-pressed={filter === item}
            className={filter === item ? "selected" : ""}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <p className="sr-only" role="status">
        {filter === "All" ? "Showing all skill categories" : `Showing ${filter} skills`}
      </p>
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index];
          return filter === "All" || group.filter === filter ? (
            <article key={group.name} className="skill-group">
              <Icon className="skill-icon" size={23} strokeWidth={1.5} />
              <h3>{group.name}</h3>
              <ul>
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <span tabIndex={0} className="skill-tag">
                      {skill.name}
                      <span className="skill-tooltip" role="tooltip">
                        {skill.note}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ) : null;
        })}
      </div>
    </div>
  );
}
