import React from "react";
import About from "../About/About";
import Contact from "../Contact/Contact";
import Navbar from "../Navbar/Navbar";
import Projects from "../Projects/Projects";
import Skills from "../Skills/Skills";
import "./Home.css";
import { ImPhone } from "react-icons/im";
import { VscGithub } from "react-icons/vsc";
import { SiGmail } from "react-icons/si";
import { FiLinkedin } from "react-icons/fi";
import { CgFileDocument } from "react-icons/cg";
import Github from "../Github/Github";
import Experience from "../Experience/Experience";
import Education from "../Education/Education";
import Certifications from "../Certifications/Certifications";
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from "../Footer/Footer";
import ResumeLink from "../ResumeLink";
import HeroProof from "./HeroProof";
AOS.init({ duration: 700, once: true, offset: 80 })


function Home() {
  return (
    <div >
      <Navbar />
      <div id="home-main">
      <div id="home" className="home-parent">
        {/* Left column: text content */}
        <div className="hero-left">
          <div data-aos="fade-down">
            <h1 id="user-detail-name">Hi, I'm <span>Deepak Pandey</span></h1>
          </div>

          <div className="typeWritter">Backend Developer · Full Stack Engineer</div>

          <div id="my-intro">
            <p>
              I build backend systems for enterprise applications, from API and database design to event-driven workflows. My full-stack experience connects those systems to useful products.
            </p>
          </div>
          <HeroProof />
          <div className="hero-actions"><a href="#experience">Explore experience</a><a href="#contact">Get in touch</a></div>

          <div className="contact-icon">
            <div>
              <a aria-label="GitHub" target="_blank" rel="noreferrer" href="https://github.com/deepak01112002">
                <VscGithub color="#40e48f" fontSize="30px" />
              </a>
            </div>
            <div>
              <a aria-label="LinkedIn" target="_blank" rel="noreferrer" href="https://www.linkedin.com/in/deepak-pandey-0511a3250/">
                <FiLinkedin color="#40e48f" fontSize="30px" />
              </a>
            </div>
            <div>
              <a aria-label="Email Deepak" href="mailto:deepak.pandey.dev01@gmail.com">
                <SiGmail color="#40e48f" fontSize="30px" />
              </a>
            </div>
            <div>
              <a aria-label="Call Deepak" href="tel:+917860863692">
                <ImPhone color="#40e48f" fontSize="30px" />
              </a>
            </div>
            <div>
              <ResumeLink aria-label="Open and download résumé">
                <CgFileDocument color="#40e48f" fontSize="30px" />
              </ResumeLink>
            </div>
          </div>
        </div>

        {/* Right column: profile photo */}
        <div className="hero-right">
          <img
            src="https://i.ibb.co/PMJzmBV/Untitled-design.jpg"
            alt="Deepak Pandey"
            className="hero-photo"
          />
        </div>
      </div>

      {/* <----other Comp-----> */}
      <div>
        <Experience />
      </div>

      <div>
        <Projects />
      </div>

      <div>
        <Skills />
      </div>

      <div>
        <About />
      </div>

      <div>
        <Education />
      </div>

      <div>
        <Certifications />
      </div>

      <div>
        <Github/>
      </div>

      <div>
        <Contact />
      </div>

      <div>
        <Footer/>
      </div>
    </div>
  </div>
  );
}

export default Home;
