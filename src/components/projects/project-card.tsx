import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import { ProjectVisual } from "./project-visual";
import type { PortfolioProject } from "@/types/portfolio";
export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <article className="project-card">
      <Link href={`/projects/${project.slug}`} className="project-art-link">
        <ProjectVisual project={project} />
      </Link>
      <div className="project-card-content">
        <p className="project-category">{project.category}</p>
        <h3>
          <Link href={`/projects/${project.slug}`}>{project.name}</Link>
        </h3>
        <p>{project.description}</p>
        <div className="tags">
          {project.technologies.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
        <details className="project-details">
          <summary>Problem & solution</summary>
          <p>
            <strong>Problem.</strong> {project.problem}
          </p>
          <p>
            <strong>Solution.</strong> {project.solution}
          </p>
        </details>
        <div className="project-links">
          <Link href={`/projects/${project.slug}`} className="text-link">
            Explore case study <span className="link-line" aria-hidden="true" />
          </Link>
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
              Live project <ExternalLink size={15} />
            </a>
          )}
          {project.sourceUrl && (
            <a href={project.sourceUrl} target="_blank" rel="noopener noreferrer">
              Source <Github size={15} />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
