import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink, Github } from "lucide-react";
import { projects, getProject } from "@/data/projects";
import { ProjectVisual } from "@/components/projects/project-visual";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectArchitecture } from "@/components/architecture/architecture";
import { ReadingProgress } from "@/components/animations/reading-progress";
import { ContactSection } from "@/components/sections/overview";
import { pageMetadata } from "@/lib/metadata";
export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  return project
    ? pageMetadata(project.name, project.description, `/projects/${project.slug}`)
    : {};
}
export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  return (
    <>
      <ReadingProgress />
      <article className="container case-study">
        <Link className="text-link case-back" href="/projects">
          Back to selected work
        </Link>
        <header className="case-header">
          <p className="eyebrow">{project.category}</p>
          <h1>
            {project.name}
            <span>.</span>
          </h1>
          <p className="case-headline">{project.headline}</p>
          <p className="case-description">{project.description}</p>
          <div className="tags">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>
        </header>
        <ProjectVisual project={project} large />
        <div className="case-content">
          <section>
            <p className="eyebrow">THE CONTEXT</p>
            <h2>The problem.</h2>
            <p>{project.problem}</p>
          </section>
          <section>
            <p className="eyebrow">THE APPROACH</p>
            <h2>A practical solution.</h2>
            <p>{project.solution}</p>
          </section>
          <section className="case-wide">
            <p className="eyebrow">SYSTEM THINKING</p>
            <h2>How the pieces connect.</h2>
            <ProjectArchitecture
              nodes={project.architecture}
              note={project.architectureNote}
              theme={project.theme}
            />
          </section>
          <section className="case-wide">
            <p className="eyebrow">CONFIRMED PROJECT SCOPE</p>
            <h2>What the project brings together.</h2>
            <ul className="feature-list">
              {project.highlights.map((item) => (
                <li key={item}>
                  <Check size={17} />
                  {item}
                </li>
              ))}
            </ul>
          </section>
          {project.screenshots?.length ? (
            <section className="case-wide">
              <h2>A closer look.</h2>
              {project.screenshots.map((shot) => (
                <Image
                  key={shot.src}
                  src={shot.src}
                  alt={shot.alt}
                  width={1400}
                  height={900}
                  sizes="90vw"
                />
              ))}
            </section>
          ) : null}
          {project.contributions?.length ? (
            <section>
              <h2>My contributions.</h2>
              <ul>
                {project.contributions.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {project.challenges?.length ? (
            <section>
              <h2>Engineering challenges.</h2>
              <ul>
                {project.challenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          ) : null}
          {project.liveUrl || project.sourceUrl ? (
            <section className="case-wide project-links">
              {project.liveUrl && (
                <a
                  className="button"
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Visit live project <ExternalLink size={16} />
                </a>
              )}
              {project.sourceUrl && (
                <a
                  className="button button-outline"
                  href={project.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View source <Github size={16} />
                </a>
              )}
            </section>
          ) : null}
        </div>
      </article>
      <section className="section container">
        <p className="eyebrow">KEEP EXPLORING</p>
        <h2 className="heading-2">More work, more possibilities.</h2>
        <div className="projects-grid related-projects">
          {projects
            .filter((item) => item.slug !== project.slug)
            .map((item) => (
              <ProjectCard key={item.slug} project={item} />
            ))}
        </div>
      </section>
      <ContactSection />
    </>
  );
}
