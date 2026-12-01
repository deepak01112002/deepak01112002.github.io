import React from "react";
import "./Projects.css";

const projects = [
  { title: "Infield V2", label: "Workforce management", description: "Architected a backend for 10K+ users with 300+ REST APIs. Built attendance, claims, visit tracking and notification workflows, offline synchronization, Kafka services and migration pipelines.", stack: "NestJS · TypeScript · MongoDB · Redis · Kafka · Kubernetes · Debezium" },
  { title: "Bill Management System", label: "Multi-client billing", description: "Designed and developed a billing platform with customer management, invoices, inventory, payments, reporting and role-based authentication. Owned development through deployment and support.", stack: "Node.js · NestJS · MongoDB · React · REST APIs" },
  { title: "DecorERP", label: "Manufacturing and business management", description: "Developed accounting, inventory, GST and manufacturing workflows, with backend APIs and responsive interfaces tailored to business requirements.", stack: "Node.js · Express · React · Next.js · MongoDB" },
  { title: "Education ERP", label: "Education management", description: "Developed ERP solutions for educational institutions covering attendance, fees, faculty-student mapping and academic workflows. Built reusable backend APIs and administrative automation modules.", stack: "Node.js · Express · React · PostgreSQL · MongoDB" },
  { title: "Point of Sale Systems", label: "Retail operations", description: "Built POS systems for business clients with QR and barcode billing, inventory tracking, sales management and analytics.", stack: "Node.js · Express · React · MongoDB" }
];

export default function Projects() {
  return <section id="projects"><h1>Selected Projects</h1><div className="projects-grid">{projects.map(project => <article className="project-card" key={project.title}><div className="project-card-header" /><div className="project-card-body"><p className="project-label">{project.label}</p><h3 className="project-title">{project.title}</h3><p className="project-description">{project.description}</p><p className="project-stack">{project.stack}</p><p className="project-private">Professional project</p></div></article>)}</div></section>;
}
