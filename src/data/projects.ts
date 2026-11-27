import type { PortfolioProject } from "@/types/portfolio";
export const projects: PortfolioProject[] = [
  {
    slug: "krishiunnati",
    pendingLiveUrl: "https://www.krishiunnati.com",
    name: "KrishiUnnati",
    category: "AgriTech · IoT · Cloud engineering",
    headline: "Intelligent agriculture through connected technology.",
    description:
      "A precision farming platform combining IoT telemetry and automated irrigation to support technology-enabled agricultural operations.",
    problem:
      "Agricultural operations need practical ways to connect field telemetry with irrigation workflows.",
    solution:
      "KrishiUnnati brings IoT telemetry, automated irrigation and a web application together using cloud technologies.",
    technologies: ["Next.js", "FastAPI", "AWS IoT Core", "MongoDB"],
    highlights: [
      "IoT telemetry",
      "Precision agriculture",
      "Automated irrigation",
      "Cloud integration",
      "Full-stack application development",
    ],
    architecture: ["IoT devices", "AWS IoT Core", "FastAPI", "MongoDB", "Next.js dashboard"],
    architectureNote:
      "Conceptual architecture based on the listed stack. The implementation topology has not been independently confirmed.",
    theme: "sage",
  },
  {
    slug: "manakrishi",
    liveUrl: "https://www.manakrishi.in/",
    name: "Manakrishi",
    category: "AgriTech · Mobile · Real-time systems",
    headline: "Connecting agriculture with drone-powered services.",
    description:
      "A real-time drone-spraying platform designed to support agricultural service workflows through mobile and cloud technologies.",
    problem:
      "Agricultural drone-spraying services need connected application workflows and timely communication.",
    solution:
      "Manakrishi combines a mobile application, a Node.js backend and real-time communication with cloud hosting on AWS EC2.",
    technologies: ["React Native", "Node.js", "AWS EC2", "WebSockets"],
    highlights: [
      "Mobile application development",
      "Real-time communication",
      "Drone-spraying service workflows",
      "Cloud deployment",
    ],
    architecture: ["Mobile application", "Node.js backend", "WebSocket communication"],
    architectureNote:
      "Conceptual architecture; AWS EC2 represents cloud hosting. Arrows show possible communication, not a verified deployment topology.",
    theme: "blue",
  },
  {
    slug: "prolance-network",
    liveUrl: "https://www.prolance.me/",
    name: "Prolance Network",
    category: "Full-stack · Networking · Real-time",
    headline: "Connecting talent with meaningful projects.",
    description:
      "A project-matching platform built with modern web technologies and real-time communication capabilities.",
    problem:
      "Connecting talent with relevant projects benefits from a shared application and timely communication.",
    solution:
      "Prolance Network brings project matching and real-time communication into a full-stack web platform.",
    technologies: ["Next.js", "Express.js", "MongoDB", "Socket.io"],
    highlights: [
      "Project matching",
      "Full-stack development",
      "Backend APIs",
      "Real-time communication",
    ],
    architecture: ["Next.js frontend", "Express.js API", "MongoDB"],
    architectureNote:
      "Conceptual architecture with Socket.io as the real-time communication layer. The exact matching logic is not documented.",
    theme: "lavender",
  },
];
export function getProject(slug: string) {
  return projects.find((project) => project.slug === slug);
}
