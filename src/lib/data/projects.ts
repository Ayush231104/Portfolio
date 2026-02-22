import type { Project } from "@/lib/types/project";

export const projects: Project[] = [
  {
    slug: "room-video-call",
    image: "room.png",
    title: "Room — Real-Time Video Conferencing Platform",
    shortDescription:
      "A real-time video conferencing platform with video calls, meetings, chat, and secure user authentication.",
    problem:
      "Built to enable seamless peer-to-peer video communication similar to Zoom. Teams needed a way to run real-time meetings with chat and secure authentication for remote collaboration.",
    solution:
      "Built a full-stack video conferencing app with WebRTC for peer-to-peer video, Socket.io for signaling and real-time chat, and Express.js + MongoDB for auth and user data. Styled with Tailwind CSS for a clean, responsive UI.",
    techStack: [
      "React",
      "WebRTC",
      "Socket.io",
      "MongoDB",
      "Express.js",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Ayush231104/RoomVideoCall",
    demoUrl: "https://roomvideocall-frontend.onrender.com/",
  },
  {
    slug: "pro-linker",
    image: "prolinker.png",
    title: "Pro Linker — Professional Networking Platform",
    shortDescription:
      "A full-stack professional networking platform inspired by LinkedIn with authentication, connections, and resume generation.",
    problem:
      "Users needed a way to create professional profiles, connect with others, and manage resumes. The app simulates real-world networking with structured user management and authentication flows.",
    solution:
      "Built with Next.js (frontend) and Express.js (backend), MongoDB for storage, and Redux Toolkit for state. Users can create profiles, add connections, and upload or download resumes as PDFs.",
    techStack: [
      "Next.js",
      "Express.js",
      "MongoDB",
      "Redux Toolkit",
      "Tailwind CSS",
    ],
    githubUrl: "https://github.com/Ayush231104/ProLinker",
    demoUrl: "https://pro-linker-lovat.vercel.app/",
  },
  {
    slug: "wanderlust",
    image: "wanderlust.png",
    title: "Wanderlust — Vacation Rental Platform",
    shortDescription:
      "A full-stack vacation rental platform similar to Airbnb with booking and rating functionality.",
    problem:
      "Property owners and travelers needed a marketplace to list spaces, book stays, and leave reviews. The system required user auth, property listings, and booking flows.",
    solution:
      "Built a full-stack rental platform with HTML/CSS/JavaScript and Bootstrap on the frontend, Express.js and MongoDB on the backend. Handles property listings, bookings, and user authentication in a rental marketplace model.",
    techStack: [
      "HTML",
      "CSS",
      "JavaScript",
      "Bootstrap",
      "MongoDB",
      "Express.js",
    ],
    githubUrl: "https://github.com/Ayush231104/Wanderlust",
    demoUrl: "https://wanderlust-jj7v.onrender.com/",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
