/* eslint-disable no-unused-vars */
import React from "react";
import { useNavigate } from "react-router-dom";
import profile from "../assets/profile.jpg";

const Home = () => {
  const navigate = useNavigate();

  const handleAboutClick = () => {
    navigate("/about");
  };

  return (
    <section className="home-section">
      <div className="home-container">
        <div className="home-left-text">
          <h1>
            <span style={{ color: "darkblue" }}>MernStack</span> Developer
          </h1>

          <p>
            Hi, I’m Vivek – a dedicated and full-stack MERN Developer with a
            strong foundation in backend and frontend development. I specialize
            in building dynamic, scalable, and high-performance web applications
            using
            <span className="highlight"> MongoDB</span>,{" "}
            <span className="highlight">Express.js</span>,{" "}
            <span className="highlight">React.js</span>, and{" "}
            <span className="highlight">Node.js</span>.
          </p>

          <button className="about-btn" onClick={handleAboutClick}>
            ABOUT ME
          </button>
        </div>

        {/* Right Image */}
        <div className="home-image">
          <img src={profile} alt="Vivek" />
        </div>
      </div>
    </section>
  );
};

export default Home;
