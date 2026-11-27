"use client";
import { useState } from "react";
import {
  Cloud,
  Database,
  Globe,
  Layers,
  Server,
  Users,
  Code2,
  Workflow,
  Wrench,
  ListChecks,
  PlugZap,
  Rocket,
} from "lucide-react";
import { lifecycle } from "@/data/experience";
const cloudNodes = [
  {
    name: "User",
    description: "The person accessing the web application through a browser.",
    icon: Users,
  },
  {
    name: "Load balancer",
    description: "Distributes incoming application traffic across application instances.",
    icon: Workflow,
  },
  {
    name: "EC2 application tier",
    description:
      "Runs the application on virtual servers. Auto Scaling adjusts the application instance capacity.",
    icon: Server,
  },
  {
    name: "Amazon RDS",
    description: "Provides a managed relational database for the data tier.",
    icon: Database,
  },
];
export function CloudArchitecture() {
  const [selected, setSelected] = useState(2);
  return (
    <div className="cloud-diagram">
      <div className="diagram-toolbar">
        <span>
          <Cloud size={16} /> AWS / THREE-TIER APPLICATION
        </span>
        <span className="diagram-hint">Select a service</span>
      </div>
      <div className="cloud-nodes">
        {cloudNodes.map((node, index) => (
          <button
            key={node.name}
            className={`cloud-node ${selected === index ? "selected" : ""} ${index === 2 ? "scaling-node" : ""}`}
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
            aria-describedby="cloud-node-detail"
          >
            <node.icon size={25} strokeWidth={1.5} />
            <span>{node.name}</span>
            {index === 2 && <small>Auto Scaling</small>}
          </button>
        ))}
      </div>
      <p className="node-detail" id="cloud-node-detail" aria-live="polite">
        <strong>{cloudNodes[selected].name}.</strong> {cloudNodes[selected].description}
      </p>
      <p className="diagram-caption">
        Illustrative three-tier architecture based on the AWS services listed in the resume.
      </p>
    </div>
  );
}
export function Lifecycle() {
  const [active, setActive] = useState(0);
  const icons = [ListChecks, Code2, PlugZap, Rocket, Wrench];
  return (
    <div className="lifecycle">
      <p className="eyebrow">From requirements to reliable applications</p>
      <div className="lifecycle-steps">
        {lifecycle.map((step, index) => {
          const Icon = icons[index];
          return (
            <button
              key={step.name}
              aria-pressed={active === index}
              aria-describedby="lifecycle-detail"
              className={active === index ? "selected" : ""}
              onClick={() => setActive(index)}
            >
              <Icon size={20} />
              <span>{step.name}</span>
            </button>
          );
        })}
      </div>
      <p id="lifecycle-detail" className="lifecycle-detail" aria-live="polite">
        {lifecycle[active].detail}
      </p>
      <p className="fine-print">
        A representation of resume-listed responsibilities, rather than a documented internal
        company workflow.
      </p>
    </div>
  );
}
export function ProjectArchitecture({
  nodes,
  note,
  theme,
}: {
  nodes: string[];
  note: string;
  theme: string;
}) {
  const [active, setActive] = useState(0);
  const icons = [Globe, Cloud, Server, Database, Layers];
  return (
    <div className={`project-architecture ${theme}`}>
      <div className="diagram-toolbar">
        <span>CONCEPTUAL SYSTEM ARCHITECTURE</span>
      </div>
      <ol className="project-nodes">
        {nodes.map((node, index) => {
          const Icon = icons[index % icons.length];
          return (
            <li key={node}>
              <button
                className={active === index ? "selected" : ""}
                onClick={() => setActive(index)}
                aria-pressed={active === index}
              >
                <Icon size={24} strokeWidth={1.5} />
                <span>{node}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <p className="diagram-caption">{note}</p>
    </div>
  );
}
