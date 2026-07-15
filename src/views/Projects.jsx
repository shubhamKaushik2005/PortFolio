import React, { useState } from 'react';
import './Projects.css';

function Projects() {
  const [mainImage, setMainImage] = useState('images/q3.jpg');

  const handleThumbnailClick = (imageSrc) => {
    setMainImage(imageSrc);
  };

  return (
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
  );
}

export default Projects;
