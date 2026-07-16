export interface RoadmapItem {
  title: string;
  description: string;
  progress: number; // 0-100
  status: "completed" | "in-progress" | "planned";
  icon: string;
  resources: string[];
}

export const roadmapItems: RoadmapItem[] = [
  {
    title: "Java & Spring Boot Development",
    description: "OOP, Spring MVC, REST APIs, JPA Hibernate, and security configuration",
    progress: 100,
    status: "completed",
    icon: "Server",
    resources: ["Spring Docs", "Java Specifications"],
  },
  {
    title: "Relational Databases",
    description: "Database normalization, indexing, transaction ACID properties, SQL queries",
    progress: 100,
    status: "completed",
    icon: "Database",
    resources: ["PostgreSQL Manual", "NPTEL DBMS Course"],
  },
  {
    title: "Docker & Docker Compose",
    description: "Containerization of backend apps, environment setup, and volume mapping",
    progress: 60,
    status: "in-progress",
    icon: "Box",
    resources: ["Docker Official Documentation"],
  },
  {
    title: "AWS Cloud Fundamentals",
    description: "EC2 instances, S3 storage, basic security groups, and deployment models",
    progress: 40,
    status: "in-progress",
    icon: "Cloud",
    resources: ["AWS Academy", "AWS Documentation"],
  },
  {
    title: "Redis Integration",
    description: "Caching hot data keys, session caching, and performance optimization",
    progress: 50,
    status: "in-progress",
    icon: "Zap",
    resources: ["Redis Documentation"],
  },
  {
    title: "Apache Kafka",
    description: "Event-driven architecture, event pipelines, producer-consumer groups",
    progress: 10,
    status: "planned",
    icon: "Activity",
    resources: ["Kafka Guides"],
  }
];
