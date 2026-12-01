import React from "react";
import "./About.css";
import ResumeLink from "../ResumeLink";

function About() {
  return (
    <section id="about" className="about section">
      <h1>About me</h1>
      <div className="about_me">
        <div className="home-img-parent">
          <img className="home-img" src="https://i.ibb.co/PMJzmBV/Untitled-design.jpg" alt="Deepak Pandey" />
        </div>
        <div className="my_introduction">
          <p className="about-eyebrow">Backend-focused · Full stack capable</p>
          <h2>Building reliable systems for real-world work.</h2>
          <p id="user-detail-intro">
            I’m <strong>Deepak Pandey</strong>, a backend-focused full stack engineer from Gorakhpur. I design and build enterprise applications, from APIs and database models to the interfaces people use every day.
          </p>
          <p>
            At FirstMeridian, I architected backend services for Infield V2, a workforce platform serving 10K+ users. My work spans NestJS, TypeScript, MongoDB, Redis and Kafka, along with offline synchronization, data migration and leading a development pod.
          </p>
          <p>
            I’ve also delivered client projects across ERP, billing and e-commerce, and mentored developers in full stack development. I enjoy turning complex requirements into maintainable software.
          </p>
          <div className="about-interests"><span>Beyond code</span><span>Singing</span><span>Travelling</span><span>Adventure stories</span></div>
          <ResumeLink className="about-resume" id="resume-button-2">Open &amp; download résumé</ResumeLink>
        </div>
      </div>
    </section>
  );
}

export default About;
