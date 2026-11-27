import Link from "next/link";
import {
  Braces,
  Cloud,
  Code2,
  Download,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Trophy,
  Workflow,
} from "lucide-react";
import { profile } from "@/data/profile";
import { projects } from "@/data/projects";
import { experience } from "@/data/experience";
import { award, certification } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/section-heading";
import { CopyEmail } from "@/components/ui/copy-email";
import { ProjectCard } from "@/components/projects/project-card";
import { CloudArchitecture, Lifecycle } from "@/components/architecture/architecture";
import { SkillsGrid } from "./skills-grid";
import { TaglineReveal } from "@/components/animations/tagline";
export function Highlights() {
  return (
    <section className="highlights container" aria-label="Professional highlights">
      {[
        { value: "3", label: "Live projects listed" },
        { value: "AWS", label: "Certified Cloud Practitioner" },
        { value: "1st", label: "Prize · Cloud Quest" },
        { value: "8.2", label: "Academic CGPA" },
      ].map((item) => (
        <div key={item.value}>
          <strong>{item.value}</strong>
          <span>{item.label}</span>
        </div>
      ))}
    </section>
  );
}
export function AboutSection({ detailed = false }: { detailed?: boolean }) {
  return (
    <section id="about" className="section container about-section">
      <div className="about-layout">
        <SectionHeading label="01 / ABOUT ME" title="Curiosity meets engineering." />
        <div className="about-copy">
          {profile.about.slice(0, detailed ? 3 : 2).map((text) => (
            <p key={text}>{text}</p>
          ))}
          {!detailed && (
            <Link href="/about" className="text-link">
              A little more about me <span className="link-line" aria-hidden="true" />
            </Link>
          )}
        </div>
      </div>
      <div className="principles-grid">
        {[
          {
            title: "Build",
            text: "Developing modern web and application solutions using full-stack technologies.",
            icon: Code2,
          },
          {
            title: "Deploy",
            text: "Bringing applications to production through cloud platforms and deployment workflows.",
            icon: Cloud,
          },
          {
            title: "Lead",
            text: "Managing technical tasks, resolving development challenges and coordinating project execution.",
            icon: Workflow,
          },
        ].map((item) => (
          <article key={item.title}>
            <span className="principle-icon">
              <item.icon size={23} strokeWidth={1.5} />
            </span>
            <h3>
              {item.title}
              <span>.</span>
            </h3>
            <p>{item.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
export function ExperienceSection({ detailed = false }: { detailed?: boolean }) {
  const job = experience[0];
  return (
    <section id="experience" className="section experience-section">
      <div className="container">
        <div className="section-heading-row">
          <SectionHeading label="02 / EXPERIENCE" title="Experience beyond the classroom." />
          {!detailed && (
            <Link href="/experience" className="text-link">
              The full story <span className="link-line" aria-hidden="true" />
            </Link>
          )}
        </div>
        <article className="experience-layout">
          <div className="experience-meta">
            <span className="timeline-marker" />
            <p className="eyebrow">{job.duration}</p>
            <p>
              <MapPin size={14} /> {job.location}
            </p>
            <span className="role-pill">{job.role}</span>
          </div>
          <div className="experience-content">
            <h3>{job.role}</h3>
            <p className="company-name">{job.company}</p>
            <p>
              Taking applications from an initial requirement to a working production environment.
            </p>
            <ul className="responsibility-list">
              {job.responsibilities.slice(0, detailed ? 7 : 4).map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <div className="tags">
              {job.technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>
        </article>
        {detailed && <Lifecycle />}
      </div>
    </section>
  );
}
export function ProjectsSection({ full = false }: { full?: boolean }) {
  return (
    <section id="projects" className="section container">
      <div className="section-heading-row">
        <SectionHeading
          label="03 / SELECTED WORK"
          title="Real problems. Practical solutions."
          description="A collection of projects exploring how software, cloud technologies and connected systems can solve meaningful challenges."
        />
        {!full && (
          <Link href="/projects" className="text-link">
            All projects <span className="link-line" aria-hidden="true" />
          </Link>
        )}
      </div>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </section>
  );
}
export function ToolkitSection() {
  return (
    <section id="toolkit" className="section toolkit-section">
      <div className="container">
        <SectionHeading
          label="04 / TECHNICAL TOOLKIT"
          title="The tools behind my work."
          description="A practical toolkit for building across the web, mobile and cloud."
        />
        <SkillsGrid />
      </div>
    </section>
  );
}
export function CloudSection() {
  return (
    <section className="section container cloud-section">
      <div className="cloud-copy">
        <p className="eyebrow">
          <Cloud size={15} /> THE CLOUD PERSPECTIVE
        </p>
        <h2 className="heading-2">From application code to cloud infrastructure.</h2>
        <p>
          Building an application is one part of the journey. Getting it into the hands of people
          takes reliable deployment, thoughtful infrastructure and practical cloud knowledge.
        </p>
        <p>
          My experience spans AWS, Azure, Vercel and Render. At Cloud Quest, I deployed a three-tier
          web application on AWS and earned first place.
        </p>
        <span className="small-award">
          <Trophy size={18} /> First prize · Cloud Quest, MLRITM
        </span>
      </div>
      <CloudArchitecture />
    </section>
  );
}
export function MilestonesSection() {
  return (
    <section id="milestones" className="section milestones-section">
      <div className="container">
        <SectionHeading label="05 / MILESTONES" title="Learning through doing." />
        <div className="milestones-grid">
          <article className="milestone-card certification-card">
            <div className="milestone-top">
              <ShieldCheck size={33} strokeWidth={1.3} />
              <span className="eyebrow">CERTIFICATION</span>
            </div>
            <p className="certification-issuer">{certification.issuer}</p>
            <h3>{certification.name}</h3>
            <p>{certification.description}</p>
            <div className="tags">
              {certification.knowledge.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
            {certification.verificationUrl && (
              <a
                className="text-link"
                href={certification.verificationUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Verify credential
              </a>
            )}
          </article>
          <article className="milestone-card award-card">
            <div className="milestone-top">
              <Trophy size={33} strokeWidth={1.3} />
              <span className="eyebrow">FIRST PLACE</span>
            </div>
            <p className="certification-issuer">{award.institution}</p>
            <h3>Cloud Quest</h3>
            <p>{award.description}</p>
            <div className="tags">
              {award.technologies.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
export function EducationSection() {
  const education = profile.education;
  return (
    <section className="section container education-section">
      <div>
        <p className="eyebrow">EDUCATION</p>
        <h2 className="heading-3">Where my engineering journey began.</h2>
      </div>
      <article className="education-card">
        <GraduationCap size={30} strokeWidth={1.4} />
        <div>
          <h3>{education.institution}</h3>
          <p>
            {education.degree} · {education.subject}
          </p>
          <p className="education-date">
            {education.duration} · Expected graduation {education.expectedGraduation}
          </p>
        </div>
        <div className="cgpa">
          <strong>{education.cgpa}</strong>
          <span>CGPA</span>
        </div>
      </article>
    </section>
  );
}
export function TaglineSection() {
  return (
    <section className="section container tagline-section">
      <Braces size={30} strokeWidth={1.2} />
      <TaglineReveal />
      <span className="eyebrow">SIMPLE ON THE OUTSIDE. THOUGHTFULLY ENGINEERED.</span>
    </section>
  );
}
export function ContactSection() {
  return (
    <section id="contact" className="contact-section">
      <div className="container contact-inner">
        <p className="eyebrow">06 / GET IN TOUCH</p>
        <div className="contact-layout">
          <div>
            <h2>
              Let’s build something meaningful<span>.</span>
            </h2>
            <p>
              Have an interesting project, professional opportunity or idea to discuss? I’d love to
              connect.
            </p>
            <Link href="/contact" className="button button-light">
              Start a conversation
            </Link>
          </div>
          <div className="contact-details">
            <span className="eyebrow">SAY HELLO</span>
            <div className="email-row">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <CopyEmail email={profile.email} />
            </div>
            <p>
              <MapPin size={16} /> {profile.location}
            </p>
            <a
              className="resume-contact"
              href={profile.resume.url}
              download={profile.resume.filename}
            >
              <Download size={16} /> Take my resume with you
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <div className="container page-intro">
      <p className="eyebrow">{label}</p>
      <h1>{title}</h1>
      <p>{description}</p>
    </div>
  );
}
