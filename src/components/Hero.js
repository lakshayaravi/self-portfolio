import React, { useEffect, useState } from "react";
import "./Hero.css";
import profile from "../Assets/Images/professional pic.jpeg";

const roles = [
  "AI & Data Science Student",
  "React Developer",
  "Java Programmer",
  "Python Developer",
];

function Hero() {
  const [text, setText] = useState("");
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    let char = 0;

    const typing = setInterval(() => {
      setText(roles[roleIndex].slice(0, char));
      char++;

      if (char > roles[roleIndex].length) {
        clearInterval(typing);

        setTimeout(() => {
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setText("");
        }, 1200);
      }
    }, 100);

    return () => clearInterval(typing);
  }, [roleIndex]);

  return (
    <section className="hero" id="home">

      <div className="hero-left">

        <h3>Hello, I'm 👋</h3>

        <h1>Lakshaya R</h1>

        <h2>
          {text}
          <span className="cursor">|</span>
        </h2>

        <p>
          Passionate AI & Data Science student who enjoys building
          responsive web applications, Java projects and intelligent
          software solutions.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn primary">
            View Projects →
          </a>
        </div>

        <div className="social-icons">

          <a
            href="https://github.com/lakshayaravi"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/lakshayaravi23/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>

          <a href="rlakshaya1002@gmail.com">
            Email
          </a>

        </div>

      </div>

      <div className="hero-right">

        <div className="profile-ring">
          <img src={profile} alt="Lakshaya R" />
        </div>

        <div className="tech html">HTML</div>
        <div className="tech react">React</div>
        <div className="tech java">Java</div>
        <div className="tech python">Python</div>

      </div>

      {/* Scroll Down */}
      <div className="scroll-down">
        <a href="#about">
          <span></span>
        </a>
      </div>

    </section>
  );
}

export default Hero;