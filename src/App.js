import React, { useState } from "react";
import "./App.css";

import Loading from "./components/Loading";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Timeline from "./components/Timeline";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading ? (
        <Loading onFinish={() => setLoading(false)} />
      ) : (
        <>
          <Navbar />

          <main>
            <section id="home">
              <Hero />
            </section>

            <section id="about">
              <About />
            </section>

            <section id="skills">
              <Skills />
            </section>

            <section id="projects">
              <Projects />
            </section>

            <section id="timeline">
              <Timeline />
            </section>

            <section id="certificates">
              <Certificates />
            </section>

            <section id="contact">
              <Contact />
            </section>
            
          </main>

          <Footer />
        </>
      )}
    </>
  );
}

export default App;