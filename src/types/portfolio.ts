export type ProjectSlug = "krishiunnati" | "manakrishi" | "prolance-network";
export interface PortfolioProject {
  slug: ProjectSlug;
  name: string;
  category: string;
  headline: string;
  description: string;
  problem: string;
  solution: string;
  technologies: string[];
  highlights: string[];
  architecture: string[];
  architectureNote: string;
  theme: "sage" | "blue" | "lavender";
  liveUrl?: string;
  /** Supplied, but keep hidden until its reachability is confirmed. */
  pendingLiveUrl?: string;
  sourceUrl?: string;
  screenshots?: { src: string; alt: string }[];
  contributions?: string[];
  challenges?: string[];
}
