import React, { useState } from 'react'
import { Link } from 'react-router-dom';
import './portfolio.css'
function Home() {
   const [mainImage, setMainImage] = useState('images/q3.jpg');
  
    const handleThumbnailClick = (imageSrc) => {
      setMainImage(imageSrc);
    };
  return (
    <>
      <main className="hero">
        <div className="hero-text">
          <h1>Hi, I am<br /><strong>Shubham Sharma</strong></h1>
          <h2>I am a Full stack deve<span className="blinking">|</span></h2>
          <p>
            Welcome to my portfolio! I'm a full-stack developer passionate about crafting seamless digital experiences.
            With expertise in both front-end and back-end technologies, I specialize in creating dynamic web solutions.
            Explore my projects to see how I blend innovation with functionality to deliver exceptional results.
            Let's build something amazing together!
          </p>
          <Link to="/resume" className="resume-button">Check</Link>
        </div>
        <div className="hero-image">
          <img src="images/q1.jpg" alt="Shubham Sharma" />
        </div>
      </main>
      <hr />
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
      <hr />
      <main className="container">
      <section className="screenshot">
        <img src={mainImage} alt="Main project screenshot" className="main-img" />
        <div className="thumbnails">
          <img src="images/q3.jpg" alt="Thumbnail 1" onClick={() => handleThumbnailClick('images/q3.jpg')} />
          <img src="images/q4.jpg" alt="Thumbnail 2" onClick={() => handleThumbnailClick('images/q4.jpg')} />
          <img src="images/q5.jpg" alt="Thumbnail 3" onClick={() => handleThumbnailClick('images/q5.jpg')} />
          <img src="images/q6.jpg" alt="Thumbnail 4" onClick={() => handleThumbnailClick('images/q6.jpg')} />
        </div>
      </section>

      <section className="project-info">
        <h1>Project Name: Fashion</h1>

        <h2>Project Feature</h2>
        <p>
          For users, it includes standard features such as user authentication, responsive design with dark/light mode,
          categorized sections for clothing, new arrivals, and shopping lists, advanced search functionality, payment
          integration with Stripe, user profile management, cart management, and order management (though this feature
          is marked as incomplete).
        </p>
        <p>
          For administrators, additional privileges include access to an admin dashboard with exclusive functionalities,
          the ability to update order statuses, delete orders, add/update products in the inventory, delete user
          accounts, and manage product comments submitted by users.
        </p>

        <h2>Frontend TechStack</h2>
        <ul>
          <li>Reactjs</li>
          <li>Javascript</li>
          <li>Tailwind CSS</li>
        </ul>

        <h2>Backend TechStack</h2>
        <ul>
          <li>Nodejs</li>
          <li>Expressjs</li>
        </ul>
        <h2>GitHub Repository</h2>
        <ul>
          <li><a href="https://github.com/shubhamKaushik2005/Fashio" target="_blank" rel="noopener noreferrer">Github Link</a></li>
        </ul>
      </section>
    </main>
    <hr />
    <main>
        <section className="experience-section">
          <h2>Experience</h2>
          <p>I am a full stack developer with expertise in both front-end and back-end technologies, allowing me to build dynamic, end-to-end web solutions.</p>
          <br />
          <div className="experience-card">
            <img src="images/q7.jpg" alt="E-commerce Project" />
            <div className="card-content">
              <h3>E-commerce-Project</h3>
              <p>
                Fashion is a full-stack web application built with MERN stack...
                user authentication, responsive design, product management...
              </p>
              <p><strong>Date:</strong> 5/2/2025 – 20/3/2025</p>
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
      <hr />
      <main className="contact-container">
        <div className="contact-left">
          <h1>Contact Me</h1>
          <ul>
            <li><span className="icon">📞</span> 9255092100</li>
            <li><span className="icon">✉️</span> Shubhamsharma1h@gamil.com</li>
            <li><span className="icon">📍</span> Gohana</li>
          </ul>
        </div>
      </main>
    </>
  )
}

export default Home
