import React from 'react'
import './Skills.css'
function Skills() {
  return (
    <>
      <section className="skills-section">
        <h2>Skills</h2>
        <p>As a full stack developer, I possess a versatile skill set encompassing both front-end and back-end technologies, enabling me to craft dynamic and comprehensive web solutions.</p>

        <div className="skills-container">
          <div className="skills-box">
            <h3>Frontend</h3>
            <div className="skill">React.js</div>
            <div className="skill">Github</div>
            <div className="skill">HTML5</div>
            <div className="skill">CSS3</div>
            <div className="skill">JavaScript</div>
          </div>

          <div className="skills-box">
            <h3>Backend</h3>
            <div className="skill">Node Js</div>
            <div className="skill">Express Js</div>
            <div className="skill">MongoDB</div>
            <div className="skill">MySQL</div>
            <div className="skill">Firebase</div>
          </div>
        </div>
        <div className="hero-image">
          <img src="images/q2.jpg" alt="Shubham Sharma" />
        </div>
      </section>
    </>
  )
}

export default Skills
