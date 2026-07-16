export interface Skill {
  name: string;
  level: number; // 0-100
  icon?: string;
}

export interface SkillCategory {
  category: string;
  icon: string;
  color: string;
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Backend",
    icon: "Server",
    color: "violet",
    skills: [
      { name: "Java", level: 88 },
      { name: "Spring Boot", level: 85 },
      { name: "Spring Security", level: 80 },
      { name: "REST API Design", level: 90 },
      { name: "Microservices", level: 72 },
      { name: "Node.js", level: 65 },
    ],
  },
  {
    category: "Database",
    icon: "Database",
    color: "emerald",
    skills: [
      { name: "PostgreSQL", level: 85 },
      { name: "MySQL", level: 78 },
      { name: "Redis", level: 75 },
      { name: "JPA / Hibernate", level: 82 },
      { name: "Query Optimization", level: 78 },
      { name: "Database Design", level: 85 },
    ],
  },
  {
    category: "Frontend",
    icon: "Monitor",
    color: "blue",
    skills: [
      { name: "React", level: 75 },
      { name: "TypeScript", level: 72 },
      { name: "Next.js", level: 68 },
      { name: "Tailwind CSS", level: 80 },
      { name: "HTML / CSS", level: 85 },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: "Cloud",
    color: "orange",
    skills: [
      { name: "Docker", level: 78 },
      { name: "Docker Compose", level: 80 },
      { name: "Linux", level: 75 },
      { name: "Git", level: 90 },
      { name: "CI/CD", level: 65 },
      { name: "AWS (basics)", level: 50 },
    ],
  },
  {
    category: "CS Fundamentals",
    icon: "Brain",
    color: "pink",
    skills: [
      { name: "Data Structures", level: 85 },
      { name: "Algorithms", level: 82 },
      { name: "System Design", level: 72 },
      { name: "OOP & Design Patterns", level: 85 },
      { name: "OS Concepts", level: 75 },
      { name: "Computer Networks", level: 70 },
    ],
  },
];
