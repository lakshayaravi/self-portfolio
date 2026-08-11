import React from "react";
import "./Footer.css";

function Footer() {

  const scrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">

      <div className="footer-logo">
        <h1>
          <span>L</span>akshaya
        </h1>

        <p>
          Artificial Intelligence & Data Science Student
        </p>
      </div>

      <div className="footer-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <div className="footer-social">

        <a
          href="https://github.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>

        <a
          href="https://linkedin.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>

        <a
          href="https://instagram.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Instagram
        </a>

        <a href="mailto:rlakshaya1002@gmail.com">
          Email
        </a>

      </div>

      <div className="footer-bottom">

        <p>
          © 2026 Lakshaya R. All Rights Reserved.
        </p>

        <button
          className="top-btn"
          onClick={scrollTop}
        >
          ↑
        </button>

      </div>

    </footer>
  );
}

export default Footer;