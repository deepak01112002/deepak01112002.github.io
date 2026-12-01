import React from "react";
import "./Experience.css";

const experiences = [
  { role: "Backend Developer | Pod Leader", company: "FirstMeridian Global Services Private Limited", duration: "Aug 2025 – Present", bullets: ["Architected the Infield V2 backend for 10K+ users, building 300+ REST APIs with NestJS and TypeScript.", "Designed attendance, claims, visit tracking, reporting and notification workflows, including offline synchronization.", "Improved API response time by 60%; reduced a database query from 60 seconds to 38 seconds through optimization and Redis caching.", "Built Kafka services and Kubernetes and Debezium migration pipelines; coordinated delivery, code reviews and mentoring as pod leader."] },
  { role: "Full Stack Developer", company: "BRT Multi Software Company", duration: "Feb 2025 – Aug 2025", bullets: ["Delivered 15+ client projects across ERP, POS, e-commerce, MLM and blockchain domains.", "Built backend APIs and business workflows with Node.js, Express.js and MongoDB, and React and Next.js interfaces.", "Owned projects from requirements through deployment, including payment and MetaMask integrations."] },
  { role: "Online Programming Tutor", company: "Trivium Education Services (P) Ltd.", duration: "Jan 2024 – Nov 2025", bullets: ["Provided real-time debugging and backend development support to clients.", "Explained programming and system design concepts and guided problem solving."] },
  { role: "Full Stack Web Developer", company: "Red & White Multimedia Education", duration: "Sep 2023 – Feb 2025", bullets: ["Built education ERP workflows and reusable APIs using Node.js, Express.js, PostgreSQL and MongoDB.", "Developed React interfaces and mentored 500+ students in MERN development, debugging and project reviews."] }
];

export default function Experience() {
  return <section id="experience" className="experience-section"><h1>Experience</h1><div className="timeline">{experiences.map(exp => <article key={exp.company} className="timeline-entry" data-aos="fade-up"><div className="timeline-dot" /><div className="timeline-card"><h3 className="exp-role">{exp.role}</h3><div className="exp-meta"><span className="exp-company">{exp.company}</span><span className="exp-duration">{exp.duration}</span></div><ul className="exp-bullets">{exp.bullets.map(bullet => <li key={bullet}>{bullet}</li>)}</ul></div></article>)}</div></section>;
}
