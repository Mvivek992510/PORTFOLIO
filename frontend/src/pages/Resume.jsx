import React from "react";


const Resume = () => {
  return (
    <section className="resume">
      <h2 className="section-title">Resume</h2>
      <p className="section-subtitle">
        Aspiring MernStack Developer passionate about building responsive and interactive websites with modern tech stacks.
      </p>

      <div className="resume-grid">
        {/* Summary */}
        <div className="resume-section">
          <h3>Summary</h3>
          <div className="resume-item">
            <h4>VIVEK MACHHI</h4>
            <p><em>Dedicated Web Developer skilled in React.js, Node.js, Express.js, MongoDB, and more. Enthusiastic about crafting clean, user-friendly websites.</em></p>
            <ul>
              <li>Anand, Gujarat</li>
              <li>+91 8866472502</li>
              <li>machhivivek17@gmail.com</li>
            </ul>
          </div>
        </div>

        {/* Experience */}
        <div className="resume-section">
          <h3>Experience</h3>
          <div className="resume-item">
            <h4>WEB DEVELOPMENT INTERN</h4>
            <span className="date">Jan 2025 – Apr 2025</span>
            <p><em>Jinarth Infotech</em></p>
            <ul>
              <li>Assisted in creating responsive websites using React.js and Tailwind CSS</li>
              <li>Collaborated with backend team for REST API integration</li>
              <li>Worked on client projects using the MERN stack</li>
            </ul>
          </div>
        </div>

        {/* Education */}
        <div className="resume-section">
          <h3>Education</h3>
          <div className="resume-item">
            <h4>MASTER OF COMPUTER APPLICATIONS (MCA)</h4>
            <span className="date">2023 – 2025</span>
            <p>Anand Institute of Management and Information Science - AIMIS Anand</p>
            <p>CGPA: 8/ 10</p>
          </div>
        </div>
        
            {/* Skills */}
          <div className="resume-section">
            <h3>Skills</h3>
            <div className="resume-item">
                <ul>
              <li>Web Technologies: HTML, CSS, React.js, Node.js, Express.js</li>
              <li>Databases: MongoDB, MySQL</li>
              <li>Tools: Git, Visual Studio Code</li>
            </ul>
            </div>
          </div>

        {/* Projects */}
        <div className="resume-section">
          <h3>Project's</h3>
          <div className="resume-item">
            <h4>JOB PORTAL WEBSITE (MERN)</h4>
            <p><em>Built a job portal connecting employers with job seekers, providing tailored job search and recruitment tools</em></p>
          </div>
          <div className="resume-item">
            <h4>JOB SEEKING DASHBOARD (MERN)</h4>
            <p><em>Designed a modern UI with job listings, application tracking, and user profiles.</em></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
