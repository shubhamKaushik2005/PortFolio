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
          <p><strong>LinkedIn:</strong> www.linkedin.com/in/shubham-sharma-017536408</p>
        </div>
      </section>

      <section className="resume-summary">
        <h2>Professional Summary</h2>
        <p>
          Results-driven full stack developer with hands-on experience building responsive web applications using React,
          Node.js, Express, and MongoDB. Skilled in designing user-friendly interfaces, implementing server-side logic,
          and delivering polished digital products that solve real business needs.
        </p>
      </section>

      <div className="resume-grid">
        <section className="resume-main">
          <div className="resume-section">
            <h2>Experience</h2>

            <article className="resume-item">
              <h3>Frontend Developer</h3>
              <p className="item-meta">Independent Projects · 2023 - 2024</p>
              <ul>
                <li>Implemented interactive UI components and dark/light mode support using React and Tailwind CSS.</li>
                <li>Created polished landing pages, portfolios, and dashboards with strong visual hierarchy and responsive layouts.</li>
                <li>Collaborated with stakeholders to translate product requirements into functional front-end features.</li>
              </ul>
            </article>
          </div>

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

          <section className="resume-section">
            <h2>Highlights</h2>
            <ul className="highlights-list">
              <li>Responsive web apps with clean UI and UX best practices.</li>
              <li>End-to-end project development from design to deployment.</li>
              <li>Fast learning curve for new libraries and frameworks.</li>
            </ul>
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
