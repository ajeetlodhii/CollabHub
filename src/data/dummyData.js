// Dummy Users
export const dummyUsers = [
  {
    id: "u1",
    name: "Alex Rivera",
    email: "alex@example.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    bio: "Full-stack developer passionate about building scalable web apps.",
    skills: ["React", "Node.js", "PostgreSQL", "JavaScript"],
    role: "Developer",
    location: "San Francisco",
    joinedAt: new Date().toISOString(),
  },
  {
    id: "u2",
    name: "Sarah Chen",
    email: "sarah@example.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=facearea&facepad=2&w=256&h=256&q=80",
    bio: "UI/UX designer focusing on clean and modern user experiences.",
    skills: ["Figma", "UI Design", "Prototyping"],
    role: "Designer",
    location: "London",
    joinedAt: new Date().toISOString(),
  },
];

// Dummy Posts
export const dummyPosts = [
  {
    id: "p1",
    authorId: "u1",
    title: "Looking for UI Designer for Startup Project",
    description:
      "Building a modern web platform and need a UI/UX designer to design dashboards and mobile screens.",
    tags: ["Startup", "UI/UX", "Web"],
    requiredSkills: ["Figma", "UI Design"],
    status: "open",
    createdAt: new Date().toISOString(),
    likes: 12,
  },
  {
    id: "p2",
    authorId: "u2",
    title: "React Developer Needed for AI Tool",
    description:
      "Working on an AI-based tool and need a frontend developer to build interactive UI.",
    tags: ["AI", "React"],
    requiredSkills: ["React", "JavaScript"],
    status: "open",
    createdAt: new Date().toISOString(),
    likes: 24,
  },
];