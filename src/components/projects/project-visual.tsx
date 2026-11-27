import {
  Cloud,
  Database,
  Leaf,
  Radio,
  Satellite,
  Server,
  Smartphone,
  Users,
  Workflow,
} from "lucide-react";
import type { PortfolioProject } from "@/types/portfolio";
export function ProjectVisual({
  project,
  large = false,
}: {
  project: PortfolioProject;
  large?: boolean;
}) {
  return (
    <div
      className={`project-visual ${project.theme} ${large ? "large" : ""}`}
      aria-label={`${project.name} conceptual architecture illustration`}
      role="img"
    >
      <span className="visual-label">
        {project.slug === "krishiunnati"
          ? "CONNECTED AGRICULTURE"
          : project.slug === "manakrishi"
            ? "AGRICULTURAL SERVICES"
            : "TALENT & OPPORTUNITY"}
      </span>
      <div className="visual-grid" aria-hidden="true" />
      <div className="visual-orbit" aria-hidden="true" />
      <div className="visual-center">
        {project.slug === "krishiunnati" ? (
          <Leaf size={45} strokeWidth={1.25} />
        ) : project.slug === "manakrishi" ? (
          <Satellite size={45} strokeWidth={1.25} />
        ) : (
          <Users size={45} strokeWidth={1.25} />
        )}
        <strong>{project.name}</strong>
        <span>
          {project.slug === "krishiunnati"
            ? "Field. Cloud. Connected."
            : project.slug === "manakrishi"
              ? "Agriculture, in real time."
              : "Better connections. Meaningful work."}
        </span>
      </div>
      <div className="visual-chip chip-one">
        {project.slug === "krishiunnati" ? (
          <Radio size={17} />
        ) : project.slug === "manakrishi" ? (
          <Smartphone size={17} />
        ) : (
          <Workflow size={17} />
        )}
        <span>
          {project.slug === "krishiunnati"
            ? "IoT telemetry"
            : project.slug === "manakrishi"
              ? "Mobile application"
              : "Project matching"}
        </span>
      </div>
      <div className="visual-chip chip-two">
        {project.slug === "krishiunnati" ? (
          <Cloud size={17} />
        ) : project.slug === "manakrishi" ? (
          <Server size={17} />
        ) : (
          <Database size={17} />
        )}
        <span>
          {project.slug === "krishiunnati"
            ? "AWS IoT Core"
            : project.slug === "manakrishi"
              ? "AWS EC2"
              : "Real-time communication"}
        </span>
      </div>
      <span className="visual-footnote">CONCEPTUAL ILLUSTRATION</span>
    </div>
  );
}
