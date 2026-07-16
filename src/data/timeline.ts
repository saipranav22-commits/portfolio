export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  type: "milestone" | "project" | "learning" | "achievement";
  icon: string;
}

export const timelineEvents: TimelineEvent[] = [
  {
    date: "2023",
    title: "Dr. N.G.P Institute of Technology",
    description: "Began B.Tech in Information Technology (Expected Graduation: 2027. Current CGPA: 7.8).",
    type: "milestone",
    icon: "Rocket",
  },
  {
    date: "2023",
    title: "NPTEL Certifications",
    description: "Completed three certifications: Programming in Java, Database Management Systems, and Python Computing.",
    type: "achievement",
    icon: "Trophy",
  },
  {
    date: "2024",
    title: "National Level Volleyball Player",
    description: "Competed at national level tournaments (Grade 8 volleyball rating). Developed strong work ethic and focus.",
    type: "achievement",
    icon: "Star",
  },
  {
    date: "2024",
    title: "Web Development Internship",
    description: "Gained initial commercial experience working with web applications, API routing, and databases.",
    type: "milestone",
    icon: "Code2",
  },
  {
    date: "2024",
    title: "400+ LeetCode Solved",
    description: "Consistently solved complex algorithmic challenges focusing on backend path finding, tree traversals, and dynamic programming.",
    type: "milestone",
    icon: "Target",
  },
  {
    date: "2024 - Present",
    title: "Flagship Project: AI Zero Trust Data Gateway",
    description: "Currently building the AI-Powered Zero Trust Data Protection Platform with Spring Boot, Docker, and Kafka.",
    type: "project",
    icon: "Shield",
  }
];
