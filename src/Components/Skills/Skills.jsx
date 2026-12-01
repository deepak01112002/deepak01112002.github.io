import React from "react";
import "./Skills.css";
import {
  SiJavascript,
  SiTypescript,
  SiNextdotjs,
  SiTailwindcss,
  SiRedux,
  SiExpress,
  SiNestjs,
  SiMongodb,
  SiPostgresql,
  SiMysql,
  SiRedis,
  SiKubernetes,
  SiGit,
  SiApachekafka,
  SiLinux,
  SiPostman,
  SiSwagger,
  SiJira,
  SiGithub,
} from "react-icons/si";
import { FaReact, FaAws, FaDocker, FaCode, FaCogs, FaExchangeAlt, FaProjectDiagram, FaServer, FaDatabase, FaNetworkWired, FaLaptopCode, FaSitemap, FaSyncAlt, FaRobot, FaBug, FaCommentDots } from "react-icons/fa";
import { IoLogoNodejs } from "react-icons/io";

const skillCategories = [
  {
    category: "Backend & Architecture",
    skills: [
      { name: "Node.js", icon: IoLogoNodejs },
      { name: "NestJS", icon: SiNestjs },
      { name: "Express.js", icon: SiExpress },
      { name: "REST APIs", icon: FaExchangeAlt },
      { name: "Microservices", icon: FaCogs },
      { name: "Event-Driven Architecture", icon: FaProjectDiagram },
      { name: "System Design", icon: FaSitemap },
      { name: "API Design", icon: FaCode },
    ],
  },
  {
    category: "Languages & Frontend",
    skills: [
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "SQL", icon: FaDatabase },
      { name: "React.js", icon: FaReact },
      { name: "Next.js", icon: SiNextdotjs },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Redux", icon: SiRedux },
    ],
  },
  {
    category: "Databases & Caching",
    skills: [
      { name: "MongoDB", icon: SiMongodb },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "MySQL", icon: SiMysql },
      { name: "Redis", icon: SiRedis },
    ],
  },
  {
    category: "Cloud & DevOps",
    skills: [
      { name: "AWS", icon: FaAws },
      { name: "Docker", icon: FaDocker },
      { name: "Kubernetes", icon: SiKubernetes },
      { name: "CI/CD", icon: FaSyncAlt },
      { name: "PM2", icon: FaServer },
      { name: "Linux", icon: SiLinux },
    ],
  },
  {
    category: "Messaging & Integration",
    skills: [
      { name: "Kafka", icon: SiApachekafka },
      { name: "Debezium", icon: FaDatabase },
      { name: "Webhooks", icon: FaExchangeAlt },
      { name: "Third-Party APIs", icon: FaNetworkWired },
    ],
  },
  {
    category: "AI-Assisted Development",
    description: "Tools and techniques for debugging, exploring solutions and supporting faster development.",
    skills: [
      { name: "ChatGPT", icon: FaRobot },
      { name: "Claude", icon: FaCommentDots },
      { name: "Kiro", icon: FaLaptopCode },
      { name: "AI-Assisted Debugging", icon: FaBug },
      { name: "Prompt Engineering", icon: FaCommentDots },
    ],
  },
  {
    category: "Tools & Foundations",
    skills: [
      { name: "Git", icon: SiGit },
      { name: "GitHub", icon: SiGithub },
      { name: "Postman", icon: SiPostman },
      { name: "Swagger", icon: SiSwagger },
      { name: "Jira", icon: SiJira },
      { name: "Data Structures & Algorithms", icon: FaLaptopCode },
      { name: "OOP & Design Patterns", icon: FaCogs },
      { name: "DBMS", icon: FaDatabase },
      { name: "Operating Systems", icon: FaServer },
      { name: "Computer Networks", icon: FaNetworkWired },
    ],
  },
];

function Skills() {
  return (
    <div id="skills">
      <h1>Skills</h1>
      {skillCategories.map((categoryObj) => (
        <div key={categoryObj.category} className="skills-category">
          <h3 className="skills-category-heading">{categoryObj.category}</h3>
          {categoryObj.description && <p className="skills-category-description">{categoryObj.description}</p>}
          <div className="skills-grid">
            {categoryObj.skills.map((skill, index) => {
              const IconComponent = skill.icon;
              return (
                <div
                  key={skill.name}
                  className="skills-card"
                  data-aos="fade-up"
                  data-aos-delay={Math.min(index * 50, 400)}
                >
                  <IconComponent className="skills-card-img" />
                  <h6 className="skills-card-name">{skill.name}</h6>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

export default Skills;
