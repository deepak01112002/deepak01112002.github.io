import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { FiMenu } from "react-icons/fi";
import { CgClose } from "react-icons/cg";
import { HiHome } from "react-icons/hi";
import { BsFillPersonLinesFill } from "react-icons/bs";
import { FaTools, FaBriefcase, FaGraduationCap } from "react-icons/fa";
import { AiTwotoneSetting } from "react-icons/ai";
import { MdContacts } from "react-icons/md";
import ResumeLink from "../ResumeLink";


function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleHamburgToggle = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <header>
      <div id="nav-menu" className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div>
          <a className="nav-head" href="#home">
            DEEPAK PANDEY
          </a>
        </div>

        <button type="button" onClick={handleHamburgToggle} className="hameburger-open-icon" aria-label="Toggle navigation" aria-expanded={menuOpen}>
          {menuOpen ? (
            <CgClose size="35px" />
          ) : (
            <FiMenu size="35px" />
          )}
        </button>
        <div id="thirdCircle" className={menuOpen ? 'nav-all-opt' : 'hameburger-open-icon-invisible'}>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link home"
            href="#home"
          >
            <span><HiHome /> Home</span>
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link about"
            href="#about"
          >
            <span><BsFillPersonLinesFill /> About</span>
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link skills"
            href="#skills"
          >
            <span><FaTools /> Skills</span>
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link projects"
            href="#projects"
          >
            <span><AiTwotoneSetting /> Projects</span>
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link experience"
            href="#experience"
          >
            <span><FaBriefcase /> Experience</span>
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link education"
            href="#education"
          >
            <span><FaGraduationCap /> Education</span>
          </a>
          <a
            onClick={() => setMenuOpen(false)}
            className="nav-link contact"
            href="#contact"
          >
            <span><MdContacts /> Contact</span>
          </a>
            <ResumeLink
              onClick={() => setMenuOpen(false)}
              className="nav-link resume"
              id="resume-button-1"
            >
              Resume
            </ResumeLink>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
