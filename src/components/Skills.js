import React from "react";
import "./Skills.css";

function Skills() {

  const frontend = [
    { icon: "🌐", name: "HTML", level: "95%" },
    { icon: "🎨", name: "CSS", level: "90%" },
    { icon: "🟨", name: "JavaScript", level: "85%" },
    { icon: "⚛️", name: "React JS", level: "25%" }
  ];

  const programming = [
    { icon: "☕", name: "Java", level: "90%" },
    { icon: "🐍", name: "Python", level: "88%" }
  ];

  const database = [
    { icon: "🗄️", name: "SQL", level: "80%" }
  ];

  const tools = [
    { icon: "🔧", name: "Git", level: "80%" },
    { icon: "💻", name: "GitHub", level: "85%" }
  ];

  const SkillCard = ({ title, data }) => (
    <div className="skill-box">

      <h3>{title}</h3>

      {data.map((skill, index) => (

        <div className="skill" key={index}>

          <div className="skill-header">

            <span className="skill-icon">
              {skill.icon}
            </span>

            <span>{skill.name}</span>

            <span>{skill.level}</span>

          </div>

          <div className="progress">

            <div
              className="progress-fill"
              style={{ width: skill.level }}
            ></div>

          </div>

        </div>

      ))}

    </div>
  );

  return (

    <section className="skills" id="skills">

      <div className="section-title">

        <h4>My Expertise</h4>

        <h2>Skills</h2>

      </div>

      <div className="skills-container">

        <SkillCard
          title="Frontend"
          data={frontend}
        />

        <SkillCard
          title="Programming"
          data={programming}
        />

        <SkillCard
          title="Database"
          data={database}
        />

        <SkillCard
          title="Tools"
          data={tools}
        />

      </div>

    </section>

  );
}

export default Skills;