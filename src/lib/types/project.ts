export interface Project {
  slug: string;
  title: string;
  image?: string; // filename inside /public/images/, e.g. "room.png"
  shortDescription: string;
  problem: string;
  solution: string;
  techStack: string[];
  githubUrl: string;
  demoUrl?: string;
  /** Optional: for full-stack depth sections on detail page */
  architectureOverview?: string;
  databaseSchema?: string;
  apiRoutesExample?: { method: string; path: string; description: string }[];
  deploymentNotes?: string;
}
