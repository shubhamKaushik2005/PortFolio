import React from 'react'
import './Resume.css'

function Resume() {
  return (
    <main className="resume-page">
      <section className="resume-header">
        <div>
          <p className="eyebrow">Resume</p>
          <h1>Shubham Sharma</h1>
          <p className="role">Full Stack Developer</p>
        </div>
        <div className="contact-card">
          <p><strong>Phone:</strong> +91 9255092100</p>
          <p><strong>Email:</strong> shubhamsharma1h@example.com</p>
          <p><strong>Location:</strong> India</p>
          <p><a href="https://www.linkedin.com/in/shubham-sharma-017536408" target="_blank" rel="noopener noreferrer">LinkedIn</a></p>
        </div>
      </section>

      <section className="resume-summary">
        <h2>Summary</h2>
        <p>
          Full Stack Web Developer skilled in the MERN stack (MongoDB, Express.js, React, Node.js), with hands-on experience building and shipping complete web applications from database schema to responsive UI. Completed an intensive full stack development program and independently built three production-style projects covering authentication, e-commerce logic, and full-stack architecture. Looking to bring this practical, project-driven foundation to a growing development team.
        </p>
      </section>

      <div className="resume-grid">
        <section className="resume-main">

          <div className="resume-section">
            <h2>Projects</h2>
            <article className="resume-item">
              <h3>Fashion</h3>
              <p className="item-meta">MERN E-commerce Platform</p>
              <p>A full-stack store with authentication, responsive navigation, product filters, cart flow, and Stripe checkout.</p>
            </article>
            <article className="resume-item">
              <h3>Portfolio Website</h3>
              <p className="item-meta">Personal Branding</p>
              <p>Designed and built a web portfolio to showcase skills, projects, and experience with a clean, modern layout.</p>
            </article>
          </div>
        </section>

        <aside className="resume-aside">
          <section className="resume-section skill-section">
            <h2>Technical Skills</h2>
            <div className="skill-group">
              <h3>Frontend</h3>
              <p>React, JavaScript, HTML5, CSS3, Tailwind, Responsive Design</p>
            </div>
            <div className="skill-group">
              <h3>Backend</h3>
              <p>Node.js, Express, MongoDB, MySQL, Firebase</p>
            </div>
            <div className="skill-group">
              <h3>Tools</h3>
              <p>Git, GitHub, VS Code, Postman, REST APIs</p>
            </div>
          </section>
        </aside>
      </div>
      <div>
        <img src="images/Resume.jpg" alt="Shubham Sharma" />
      </div>
    </main>
  )
}

export default Resume
