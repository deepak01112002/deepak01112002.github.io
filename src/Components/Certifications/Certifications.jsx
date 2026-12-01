import React from "react";
import "./Certifications.css";
import { FaCertificate } from "react-icons/fa";

const certifications = [
  { title: 'Technology & Marketing Award (Q3 FY 2025–26)', issuer: 'FirstMeridian Global Services', icon: FaCertificate },
  { title: 'Full Stack Web Development Certification', issuer: 'Masai School', icon: FaCertificate },
  {
    title: 'Prompt Engineering Certification',
    issuer: 'Masai School',
    icon: FaCertificate,
  },
];

function Certifications() {
  return (
    <section id="certifications" className="certifications-section">
      <h1>Certifications</h1>
      <div className="certifications-grid">
        {certifications.map((cert, index) => {
          const IconComponent = cert.icon;
          return (
            <div
              key={index}
              className="certification-card"
              data-aos="zoom-in"
            >
              <IconComponent className="cert-icon" />
              <h3 className="cert-title">{cert.title}</h3>
              <p className="cert-issuer">{cert.issuer}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Certifications;
