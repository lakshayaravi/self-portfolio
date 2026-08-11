import React from "react";
import "./About.css";

function About() {
  return (
    <section className="about" id="about">

      {/* Section Title */}
      <div className="about-title">
        <h4>Get To Know</h4>
        <h2>About Me</h2>
      </div>

      {/* About Content */}
      <div className="about-container">

        {/* Left Side */}
        <div className="about-left">
          <div className="about-card">

            <h3>Hello 👋</h3>

            <p>
              I'm <span>Lakshaya R</span>, a B.Tech Artificial Intelligence &
              Data Science student passionate about creating modern web
              applications and solving real-world problems through technology.
            </p>

            <p>
              I enjoy developing responsive React applications,
              Java-based software, and Python projects. My goal is
              to become an AI Engineer and Full Stack Developer.
            </p>

          </div>
        </div>

        {/* Right Side */}
        <div className="about-right">

          <div className="info-card">
            <div className="icon">🎓</div>
            <h3>Education</h3>
            <p>B.Tech AI & Data Science</p>
          </div>

          <div className="info-card">
            <div className="icon">💻</div>
            <h3>Projects</h3>
            <p>10+ Academic Projects</p>
          </div>

          <div className="info-card">
            <div className="icon">🧠</div>
            <h3>Interests</h3>
            <p>Artificial Intelligence</p>
          </div>

          <div className="info-card">
            <div className="icon">⌨️</div>
            <h3>Programming</h3>
            <p>Java • Python • React</p>
          </div>

        </div>
      </div>

      {/* Statistics */}
      <div className="stats">

        <div className="stat-card">
          <h2>10+</h2>
          <p>Projects</p>
        </div>

        <div className="stat-card">
          <h2>15+</h2>
          <p>Certificates</p>
        </div>

        <div className="stat-card">
          <h2>5+</h2>
          <p>Technologies</p>
        </div>

        <div className="stat-card">
          <h2>100%</h2>
          <p>Passion</p>
        </div>

      </div>

    </section>
  );
}

export default About;