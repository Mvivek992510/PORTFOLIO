import React from "react";

import profileImg from "../assets/profile.jpg"; // Place your image inside src/assets/

const About = () => {
  return (
    <section className="about-section">
      <h2 className="about-title">About</h2>
      <p className="about-intro">
        I love turning creative concepts into fully functional interfaces that users enjoy.
        For me, great design isn’t just about looks — it’s about clean, efficient code that
        works beautifully behind the scenes.
      </p>

      <div className="about-container">
        <img src={profileImg} alt="Profile" className="about-image" />

        <div className="about-content">
          <h3 className="about-role">MernStack Developer</h3>
          <p className="about-description">
           I’m always exploring new technologies in the MERN stack, keeping up with the latest backend and frontend advancements, and pushing myself to build full-stack web applications that are secure, scalable, and impactful
          </p>

          <div className="about-details">
            <ul>
              <li><strong>Birthday:</strong> 25 oct 2002</li>
              <li><strong>Phone:</strong> +91 8866472502</li>
              <li><strong>City:</strong> Anand | Gujarat</li>
            </ul>
            <ul>
              <li><strong>Age:</strong> 22</li>
              <li><strong>Degree:</strong> Master (MCA)</li>
              <li><strong>Email:</strong> machhivivek17@gmail.com</li>
            </ul>
          </div>

          <p className="about-footer">
          I'm passionate about crafting seamless, high-performance MERN stack applications that not only look great but also offer intuitive and engaging user experiences. I stay up to date with the latest trends in MongoDB, Express, React, and Node.js, and constantly challenge myself to push the boundaries of full-stack web development.
          </p>
        </div>
      </div>

       <div className="skills-section">
        <h2 className="section-title">Skills</h2>
        <p className="section-subtitle">
          I'm proficient in core frontend technologies like HTML, CSS, and JavaScript, and have hands-on experience working with React.js to build dynamic, responsive websites. I'm continuously enhancing my UI/UX skills through real-world projects.
        </p>

        <div className="skills-container">
          <div className="skill-box">
            <span>HTML</span><span>95%</span>
            <div className="skill-bar"><div className="skill-fill html"></div></div>
          </div>
          <div className="skill-box">
            <span>CSS</span><span>80%</span>
            <div className="skill-bar"><div className="skill-fill css"></div></div>
          </div>
          <div className="skill-box">
            <span>TAILWIND</span><span>60%</span>
            <div className="skill-bar"><div className="skill-fill tailwind"></div></div>
          </div>
          <div className="skill-box">
            <span>JAVASCRIPT</span><span>90%</span>
            <div className="skill-bar"><div className="skill-fill js"></div></div>
          </div>
          <div className="skill-box">
            <span>REACT.JS</span><span>80%</span>
            <div className="skill-bar"><div className="skill-fill react"></div></div>
          </div>
          <div className="skill-box">
            <span>NODE JS</span><span>95%</span>
            <div className="skill-bar"><div className="skill-fill github"></div></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
