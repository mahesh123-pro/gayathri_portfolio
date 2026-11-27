export type SkillFilter = "All" | "Frontend" | "Backend" | "Cloud" | "Mobile" | "DevOps";
export const skillFilters: SkillFilter[] = [
  "All",
  "Frontend",
  "Backend",
  "Cloud",
  "Mobile",
  "DevOps",
];
export const skillGroups: {
  name: string;
  filter: SkillFilter;
  skills: { name: string; note: string }[];
}[] = [
  {
    name: "Programming languages",
    filter: "Backend",
    skills: [
      { name: "JavaScript", note: "Full-stack application development." },
      { name: "Python", note: "Programming and backend development." },
      { name: "C", note: "Programming language in the technical toolkit." },
    ],
  },
  {
    name: "Frontend development",
    filter: "Frontend",
    skills: [
      { name: "React.js", note: "Web application development at GKLT." },
      { name: "Next.js", note: "KrishiUnnati and Prolance Network." },
      { name: "Tailwind CSS", note: "Interface styling." },
    ],
  },
  {
    name: "Backend development",
    filter: "Backend",
    skills: [
      { name: "Node.js", note: "Manakrishi and application backends." },
      { name: "Express.js", note: "Prolance Network backend." },
      { name: "REST APIs", note: "API development and third-party integrations." },
      { name: "FastAPI", note: "Used in KrishiUnnati." },
    ],
  },
  {
    name: "Databases",
    filter: "Backend",
    skills: [
      { name: "MongoDB", note: "KrishiUnnati and Prolance Network." },
      { name: "Firebase", note: "Full-stack applications at GKLT." },
      { name: "SQLite", note: "Database technology in the technical toolkit." },
    ],
  },
  {
    name: "Cloud engineering",
    filter: "Cloud",
    skills: [
      { name: "AWS", note: "Application deployment and Cloud Quest." },
      { name: "Azure", note: "Application deployment at GKLT." },
      { name: "Vercel", note: "Application deployment at GKLT." },
      { name: "Render", note: "Application deployment at GKLT." },
      { name: "AWS IoT Core", note: "Used in KrishiUnnati." },
      { name: "AWS EC2", note: "Manakrishi hosting and Cloud Quest." },
    ],
  },
  {
    name: "DevOps & development tools",
    filter: "DevOps",
    skills: [
      { name: "Docker", note: "Development tooling." },
      { name: "Git", note: "Version control." },
      { name: "GitHub", note: "Source collaboration tooling." },
      { name: "GitHub Actions", note: "Automation tooling." },
      { name: "CI/CD", note: "Continuous integration and deployment workflows." },
    ],
  },
  {
    name: "Mobile development",
    filter: "Mobile",
    skills: [
      { name: "Flutter", note: "Mobile development toolkit." },
      { name: "React Native", note: "Used in Manakrishi." },
    ],
  },
  {
    name: "Real-time technologies",
    filter: "Backend",
    skills: [
      { name: "WebSockets", note: "Real-time communication in Manakrishi." },
      { name: "Socket.io", note: "Real-time communication in Prolance Network." },
    ],
  },
];
