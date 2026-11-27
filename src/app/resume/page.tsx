import { Download, ExternalLink } from "lucide-react";
import { PageIntro } from "@/components/sections/overview";
import { PrintButton } from "@/components/ui/print-button";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { skillGroups } from "@/data/skills";
import { certification, award } from "@/data/certifications";
import { pageMetadata } from "@/lib/metadata";
export const metadata = pageMetadata(
  "Resume",
  "View and download Adivi Gayathri’s public resume, covering experience, projects, AWS certification and education.",
  "/resume",
);
export default function Resume() {
  return (
    <>
      <PageIntro
        label="THE PROFESSIONAL OVERVIEW"
        title="A resume. A starting point."
        description="Experience, technical skills and the work behind them, in one place."
      />
      <div className="container resume-page">
        <div className="resume-actions">
          <a className="button" href={profile.resume.url} download={profile.resume.filename}>
            <Download size={17} /> Download PDF
          </a>
          <a
            className="button button-outline"
            href={profile.resume.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open PDF <ExternalLink size={17} />
          </a>
          <PrintButton />
        </div>
        <p className="fine-print resume-privacy">
          Public copy · Personal phone information is kept private.
        </p>
        <iframe
          className="resume-viewer"
          src={`${profile.resume.url}#toolbar=0`}
          title="Adivi Gayathri public resume PDF"
        />
        <article className="resume-summary">
          <header>
            <h2>{profile.name}</h2>
            <p>Tech Lead · Full-Stack Developer · AWS Certified Cloud Practitioner</p>
            <p>
              <a href={`mailto:${profile.email}`}>{profile.email}</a> · {profile.location}
            </p>
          </header>
          <section>
            <h3>Professional experience</h3>
            <h4>
              {experience[0].role} · {experience[0].company}
            </h4>
            <p>{experience[0].duration}</p>
            <ul>
              {experience[0].responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          <section>
            <h3>Selected projects</h3>
            {projects.map((project) => (
              <div key={project.slug}>
                <h4>{project.name}</h4>
                <p>{project.description}</p>
                <p className="fine-print">{project.technologies.join(" · ")}</p>
              </div>
            ))}
          </section>
          <section>
            <h3>Technical skills</h3>
            {skillGroups.map((group) => (
              <p key={group.name}>
                <strong>{group.name}:</strong> {group.skills.map((skill) => skill.name).join(", ")}
              </p>
            ))}
          </section>
          <section>
            <h3>Certifications & achievements</h3>
            <h4>{certification.name}</h4>
            <p>{certification.issuer}</p>
            <h4>{award.name}</h4>
            <p>{award.description}</p>
          </section>
          <section>
            <h3>Education</h3>
            <h4>{profile.education.institution}</h4>
            <p>
              {profile.education.degree} · {profile.education.subject}
            </p>
            <p>
              {profile.education.duration} · CGPA {profile.education.cgpa}
            </p>
          </section>
        </article>
      </div>
    </>
  );
}
