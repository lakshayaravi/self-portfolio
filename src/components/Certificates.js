import React from "react";
import "./Certificates.css";

import pic1 from "../Assets/Certificates/pic1.jpeg";
import pic2 from "../Assets/Certificates/pic2.jpeg";
import pic3 from "../Assets/Certificates/pic3.jpeg";
import pic4 from "../Assets/Certificates/pic4.jpeg";
import pic5 from "../Assets/Certificates/pic5.jpeg";

const certificates = [
  {
    title: "Responsive Web Design",
    provider: "FreeCodeCamp",
    image: pic1
  },
  {
    title: "Java Fundamentals",
    provider: "Infosys Springboard",
    image: pic2
  },
  {
    title: "Python Fundamentals",
    provider: "Infosys Springboard",
    image: pic3
  },
  {
    title: "Microsoft Azure",
    provider: "Microsoft",
    image: pic4
  },
  {
    title: "Digital Skills",
    provider: "Accenture",
    image: pic5
  }
];

function Certificates() {
  return (
    <section className="certificates" id="certificates">

      <div className="certificate-title">
        <h4>Achievements</h4>
        <h2>Certificates</h2>
      </div>

      <div className="certificate-grid">

        {certificates.map((item, index) => (
          <div className="certificate-card" key={index}>

            <img src={item.image} alt={item.title} />

            <div className="certificate-content">

              <div className="award">🏆</div>

              <h3>{item.title}</h3>

              <p>{item.provider}</p>

              <button type="button">
                View Certificate
              </button>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Certificates;