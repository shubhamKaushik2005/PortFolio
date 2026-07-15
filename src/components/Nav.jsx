import React from 'react';
import { Link } from 'react-router-dom';

function Nav() {
  return (
    <>
      <header>
        <nav className="navbar">
          <Link to="/">
            <div className="logo">Web Developer</div>
          </Link>
          <ul className="nav-links">
            <li><Link to="/about">About</Link></li>
            <li><Link to="/skills">Skills</Link></li>
            <li><Link to="/projects">Projects</Link></li>
            <li><Link to="/experience">Experience</Link></li>
            <li><Link to="/resume">Resume</Link></li>
          </ul>
        </nav>
      </header>
    </>
  );
}

export default Nav;
