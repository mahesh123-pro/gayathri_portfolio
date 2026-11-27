"use client";
import { useEffect, useState } from "react";
const sections = [
  ["home", "Overview"],
  ["about", "About"],
  ["experience", "Experience"],
  ["projects", "Projects"],
  ["toolkit", "Toolkit"],
  ["milestones", "Milestones"],
  ["contact", "Contact"],
] as const;
export function SectionIndicators() {
  const [active, setActive] = useState<string>("home");
  useEffect(() => {
    const media = window.matchMedia("(min-width:1500px)");
    let observer: IntersectionObserver | undefined;
    function connect() {
      observer?.disconnect();
      if (!media.matches) return;
      observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((entry) => entry.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          if (visible) setActive(visible.target.id);
        },
        { rootMargin: "-20% 0px -55% 0px", threshold: 0 },
      );
      for (const [id] of sections) {
        const element = document.getElementById(id);
        if (element) observer.observe(element);
      }
    }
    connect();
    media.addEventListener("change", connect);
    return () => {
      observer?.disconnect();
      media.removeEventListener("change", connect);
    };
  }, []);
  return (
    <nav aria-label="On this page" className="section-indicators">
      {sections.map(([id, label]) => (
        <a
          key={id}
          aria-label={label}
          href={"#" + id}
          aria-current={active === id ? "location" : undefined}
        >
          <span>{label}</span>
          <i aria-hidden="true" />
        </a>
      ))}
    </nav>
  );
}
