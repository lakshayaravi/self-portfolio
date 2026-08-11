import React from "react";
import "./Projects.css";

import water from "../Assets/Images/dashboard.png.jpeg";
import music from "../Assets/Images/pic6.jpeg";
import chatbot from "../Assets/Images/pic8.jpeg";
import stopwatch from "../Assets/Images/pic7.jpeg";

const projects = [
  {
    title: "Ward Water Supply Dashboard",
    image: water,
    description:
      "Smart dashboard for monitoring ward-wise water distribution using React, Flask and SQLite.",
    tech: ["React", "Flask", "SQLite"],
    github:
      "https://github.com/lakshayaravi/Ward-Water-Supply-Dashboard",
    demo:
      "https://drive.google.com/file/d/1aMBSaiPADuu81H-HhO_b1V2F8PKTPYHL/view",
    featured: true,
  },

  {
    title: "MusicStream",
    image: music,
    description:
      "Modern music streaming landing page built using React.js with a clean and responsive user interface.",
    tech: ["React", "CSS"],
    github: "https://github.com/lakshayaravi/music-stream",
  },

  {
    title: "AI Chatbot",
    image: chatbot,
    description:
      "An intelligent AI chatbot developed using Java Swing and NLP concepts. It provides interactive conversations with a user-friendly desktop interface.",
    tech: ["Java", "Java Swing", "NLP"],
    github:
      "https://github.com/lakshayaravi/codealpha_tasks",
    demo:
      "https://www.linkedin.com/in/lakshayaravi23/recent-activity/all/",
  },

  {
    title: "Dynamic Stopwatch",
    image: stopwatch,
    description:
      "Interactive stopwatch application with start, pause, reset and real-time timer functionality.",
    tech: ["HTML", "CSS", "JavaScript"],
    github: "https://github.com/lakshayaravi/dynamic-stopwatch",
  },
];

function Projects() {
  return (
    <section className="projects" id="projects">

      <div className="section-heading">
        <h4>My Work</h4>
        <h2>Projects</h2>
      </div>

      <div className="project-grid">

        {projects.map((project, index) => (
          <div
            className={
              project.featured
                ? "project-card featured"
                : "project-card"
            }
            key={index}
          >

            {project.featured && (
              <div className="featured-badge">
                ⭐ Featured
              </div>
            )}

            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>

            <div className="project-content">

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-stack">
                {project.tech.map((item, i) => (
                  <span key={i}>{item}</span>
                ))}
              </div>

              <div className="project-buttons">

                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    GitHub
                  </a>
                )}

                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                  </a>
                )}

              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
}

export default Projects;