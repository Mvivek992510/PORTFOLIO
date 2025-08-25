
import React, { useState } from "react";






const projectsData = [
  {
    id: 1,
    title: "TIFIN MANAGEMENT SYSTEM",
    image: "/images/tifin.png",
    category: ".REACT",
  },

  {
    id: 2,
    title: "JOB SEEKING",
    image: "/images/jobseeking.png",
    category: "MERNSTACK",
  },

  {
    id: 3,
    title: "JOB PORTAL",
    image: "/images/jobportal.png",
    category: "MERNSTACK",
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState("ALL");

  const filteredProjects =
    activeCategory === "ALL"
      ? projectsData
      : projectsData.filter((project) =>
          project.category.toLowerCase().includes(activeCategory.toLowerCase())
        );

  return (
    <section className="projects-section">
      <h2 className="section-title">Project's</h2>
      <p className="section-description">
        A showcase of my latest web development projects using modern technologies
        like Mernstack.
      </p>

      <div className="filter-buttons">
        <button
          className={activeCategory === "ALL" ? "active" : ""}
          onClick={() => setActiveCategory("ALL")}
        >
          ALL
        </button>
        <button
          className={activeCategory === ".REACT" ? "active" : ""}
          onClick={() => setActiveCategory(".REACT")}
        >
          .REACT
        </button>
        <button
          className={activeCategory === "MERNSTACK" ? "active" : ""}
          onClick={() => setActiveCategory("MERNSTACK")}
        >
          MERNSTACK
        </button>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project) => (
          <div key={project.id} className="project-card">
            <img src={project.image} alt={project.title} />
            <h4>{project.title}</h4>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
