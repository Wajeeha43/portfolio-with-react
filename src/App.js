import React, { useState } from "react";
import "./App.css";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={darkMode ? "app dark" : "app"}>
      {/* Navbar */}
      <nav className="navbar">
        <h1>Wajeeha Shaikh</h1>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
          <button onClick={toggleMode} className="mode-btn">
            {darkMode ? "Light" : "Dark"}
          </button>
        </div>
      </nav>

      {/* Home Section */}
      <section id="home" className="home">
        <div className="content">
          <h2>
            Hello, I’m <span>Wajeeha Shaikh</span>
          </h2>
          <p>
            A passionate designer and front-end developer who creates elegant,
            modern, and user-friendly web experiences. I love bringing ideas to
            life with clean design and smooth interactions.
          </p>
          <p>
            Explore my portfolio to see my projects, skills, and contact
            information.
          </p>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="projects">
        <h2>My Projects</h2>

        <div className="project-category">
          <h3>🌸 HTML, CSS Projects</h3>
          <div className="project-list">
            <div className="project-card">
              <h4>Portfolio Website</h4>
              <p>
                Elegant portfolio using HTML and CSS with smooth layout and
                animations.
              </p>
            </div>
            <div className="project-card">
              <h4>Poster & Brochure Design</h4>
              <p>Creative and aesthetic UI layouts for design showcases.</p>
            </div>
          </div>
        </div>

        <div className="project-category">
          <h3>⚡ JavaScript Projects</h3>
          <div className="project-list">
            <div className="project-card">
              <h4>Weather App</h4>
              <p>
                Displays live weather data using public API with responsive UI.
              </p>
            </div>
            <div className="project-card">
              <h4>Countdown Timer</h4>
              <p>
                Dynamic timer built with vanilla JavaScript for events and
                deadlines.
              </p>
            </div>
          </div>
        </div>

        <div className="project-category">
          <h3>⚛️ React Projects</h3>
          <div className="project-list">
            <div className="project-card">
              <h4>News API App</h4>
              <p>
                React-based app that fetches real-time news with a clean,
                readable UI.
              </p>
            </div>
            <div className="project-card">
              <h4>To-Do App</h4>
              <p>Organize daily tasks using React state and event handling.</p>
            </div>
            <div className="project-card">
              <h4>Dark/Light Mode</h4>
              <p>React app that lets users toggle between light and dark themes.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="skills">
        <h2>My Skills</h2>
        <div className="skill-bar">
          <p>HTML</p>
          <div className="bar">
            <span style={{ width: "95%" }}></span>
          </div>
        </div>
        <div className="skill-bar">
          <p>CSS</p>
          <div className="bar">
            <span style={{ width: "90%" }}></span>
          </div>
        </div>
        <div className="skill-bar">
          <p>JavaScript</p>
          <div className="bar">
            <span style={{ width: "80%" }}></span>
          </div>
        </div>
        <div className="skill-bar">
          <p>React</p>
          <div className="bar">
            <span style={{ width: "75%" }}></span>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Me</h2>
        <div className="contact-info">
          <p>
            Email:{" "}
            <a href="mailto:shaikhW09@gmail.com">shaikhW09@gmail.com</a>
          </p>
          <p>
            GitHub:{" "}
            <a
              href="https://github.com/Wajeeha43"
              target="_blank"
              rel="noreferrer"
            >
              Wajeeha43
            </a>
          </p>
          <p>
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/wajeeha-shaikh-a5849a38a?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
              target="_blank"
              rel="noreferrer"
            >
              Wajeeha Shaikh
            </a>
          </p>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 Wajeeha Shaikh. All Rights Reserved.</p>
      </footer>
    </div>
  );
}

export default App;
