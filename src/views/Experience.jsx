import React from 'react'
import './Experience.css';
function Experience() {
  return (
    <>
      <main>
        <section className="experience-section">
          <h2>Experience</h2>
          <p>I am a full stack developer with expertise in both front-end and back-end technologies, allowing me to build dynamic, end-to-end web solutions.</p>
          <br />
          <div className="experience-card">
            <img src="images/q7.jpg" alt="E-commerce Project" />
            <div className="card-content">
              <h3>Fashion Project</h3>
              <p>
                Fashion is a full-stack web application built with MERN stack...
                user authentication, responsive design, product management...
              </p>
              <p><strong>Date:</strong> 5/2/2025 – 20/3/2025</p>
              <li><a href="https://github.com/shubhamKaushik2005/Fashio" target="_blank" rel="noopener noreferrer">Github Link</a></li>
            </div>
          </div>
          <div className="experience-card">
            <img src="images/Myntra.jpg" alt="E-commerce Project" />
            <div className="card-content">
              <h3>Myntra Project</h3>
              <p>
                Myntra is a full-stack web application built with MERN stack...
                user authentication, responsive design, product management...
              </p>
              <p><strong>Date:</strong> 5/2/2025 – 20/3/2025</p>
              <li><a href="https://github.com/shubhamKaushik2005/Myntra" target="_blank" rel="noopener noreferrer">Github Link</a></li>
            </div>
          </div>
          <div className="experience-card">
            <img src="images/GrowFast.jpg" alt="E-commerce Project" />
            <div className="card-content">
              <h3>Grow Fast Project</h3>
              <p>
                Grow Fast is a full-stack web application built with MERN stack...
                user authentication, responsive design, product management...
              </p>
              <p><strong>Date:</strong> 5/2/2025 – 20/3/2025</p>
              <li><a href="https://github.com/pdp2004/Grow_Fast" target="_blank" rel="noopener noreferrer">Github Link</a></li>
            </div>
          </div>
        </section>
      </main>

    </>
  )
}

export default Experience
