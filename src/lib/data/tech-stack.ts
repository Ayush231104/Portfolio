export interface TechItem {
  id: string;
  name: string;
  description: string;
  icon: string;            // path relative to /public
  invertOnDark?: boolean;  // true = apply dark:invert so black logos show as white
}

export const techStack: TechItem[] = [
  // Frontend
  {
    id: "react",
    name: "React.js",
    description: "Component-based UI and hooks.",
    icon: "/icons/tech/react.svg",
    invertOnDark: false,
  },
  {
    id: "nextjs",
    name: "Next.js",
    description: "SSR, App Router, and routing.",
    icon: "/icons/tech/nextjs.svg",
    invertOnDark: true, // black logo — invert to white on dark bg
  },
  {
    id: "typescript",
    name: "TypeScript",
    description: "Type-safe JavaScript.",
    icon: "/icons/tech/typescript.svg",
    invertOnDark: false,
  },
  {
    id: "redux",
    name: "Redux Toolkit",
    description: "Scalable state management.",
    icon: "/icons/tech/redux.svg",
    invertOnDark: false,
  },
  {
    id: "tailwindcss",
    name: "Tailwind CSS",
    description: "Utility-first styling.",
    icon: "/icons/tech/tailwindcss.svg",
    invertOnDark: false,
  },
  // Backend
  {
    id: "nodejs",
    name: "Node.js",
    description: "JavaScript server runtime.",
    icon: "/icons/tech/nodejs.svg",
    invertOnDark: false,
  },
  {
    id: "express",
    name: "Express.js",
    description: "REST APIs and middleware.",
    icon: "/icons/tech/express.svg",
    invertOnDark: true, // monochrome black wordmark
  },
  {
    id: "socketio",
    name: "Socket.io",
    description: "Real-time bidirectional events.",
    icon: "/icons/tech/socketio.svg",
    invertOnDark: true,
  },
  // Database
  {
    id: "mongodb",
    name: "MongoDB",
    description: "NoSQL document database.",
    icon: "/icons/tech/mongodb.svg",
    invertOnDark: false,
  },
  // Tools
  {
    id: "github",
    name: "Git & GitHub",
    description: "Version control and collaboration.",
    icon: "/icons/tech/github.svg",
    invertOnDark: true, // black Octocat mark
  },
  {
    id: "jwt",
    name: "JWT Auth",
    description: "Stateless auth and sessions.",
    icon: "/icons/tech/jwt.svg",
    invertOnDark: false,
  },
  {
    id: "restapi",
    name: "REST APIs",
    description: "API design and integration.",
    icon: "/icons/tech/restapi.svg",
    invertOnDark: false,
  },
];

// Legacy export kept for compatibility
export const techStackCategories = techStack;
