import React from "react";
import "./Timeline.css";

const timelineData = [
  {
    year: "2024",
    icon: "🏫",
    title: "Started B.Tech",
    description:
      "Started my B.Tech in Artificial Intelligence & Data Science and strengthened my programming fundamentals."
  },
  {
    year: "2025",
    icon: "💻",
    title: "Programming Journey",
    description:
      "Learned Java, Python, Data Structures, HTML, CSS, and JavaScript through academic projects."
  },
  {
    year: "2026",
    icon: "⚛️",
    title: "React Development",
    description:
      "Built modern React applications including MusicStream and my Personal Portfolio."
  },
  {
    year: "2026",
    icon: "🚰",
    title: "Major Project",
    description:
      "Developed the Ward Water Supply Measurement & Equity Dashboard using React, Flask, and SQLite."
  },
  {
    year: "Future",
    icon: "🎯",
    title: "Career Goal",
    description:
      "Become an AI Engineer and Full Stack Developer while building innovative real-world applications."
  }
];

function Timeline() {
  return (
    <section className="timeline-section" id="timeline">

      <div className="timeline-heading">
        <h4>My Journey</h4>
        <h2>Education & Experience</h2>
      </div>

      <div className="timeline">

        {timelineData.map((item, index) => (

          <div
            className={`timeline-item ${
              index % 2 === 0 ? "left" : "right"
            }`}
            key={index}
          >

            <div className="timeline-content">

              <div className="timeline-icon">
                {item.icon}
              </div>

              <span className="year">{item.year}</span>

              <h3>{item.title}</h3>

              <p>{item.description}</p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Timeline;