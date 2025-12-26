import { useState } from "react";
import "./App.css";

export default function App() {
  const [textToggle, setTextToggle] = useState(false);
  const [colorToggle, setColorToggle] = useState(false);
  const [bgMode, setBgMode] = useState(1);
  const [theme, setTheme] = useState("dark"); // dark | light

  const handleNameClick = () => {
    setTextToggle(!textToggle);
    setColorToggle(!colorToggle);
  };

  const fullName = "Mehak Asija";

  return (
    <div className={`app ${theme}`}>
      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Mehak</h2>

        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* THEME TOGGLE */}
        <button
          className="theme-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
        >
          {theme === "dark" ? "☀ Light" : "🌙 Dark"}
        </button>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className={`hero ${
          bgMode === 1
            ? "bg-dark"
            : bgMode === 2
            ? "bg-gradient"
            : "bg-image"
        }`}
      >
        <div className="overlay"></div>

        <div className="hero-center">
          {/* PER LETTER NAME */}
          <h1
            className={`hero-name ${colorToggle ? "alt-color" : ""}`}
            onClick={handleNameClick}
          >
            {fullName.split("").map((char, index) => (
              <span
                key={index}
                className="letter"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </h1>

          <p className="hero-text">
            {textToggle ? "I ❤️ Coding" : "I am a Software Developer"}
          </p>

          <p className="hero-sub">
            I build production-ready Full Stack Applications
          </p>

          {/* BACKGROUND SWITCH */}
          <div className="bg-switch">
            <button onClick={() => setBgMode(1)}>Dark</button>
            <button onClick={() => setBgMode(2)}>Gradient</button>
            <button onClick={() => setBgMode(3)}>Image</button>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="section">
        <h2>About Me</h2>
        <p>
          I am a BCA student with a strong interest in software development
          and problem solving. I enjoy working with data structures and
          building web applications.
        </p>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <h2>Tech Stack</h2>
        <div className="skills-grid">
          <Skill name="C++" color="#00599C" />
          <Skill name="JavaScript" color="#F7DF1E" />
          <Skill name="React" color="#61DAFB" />
          <Skill name="HTML" color="#E34F26" />
          <Skill name="CSS" color="#1572B6" />
          <Skill name="MySQL" color="#4479A1" />
          <Skill name="Git" color="#F05032" />
          <Skill name="GitHub" color="#ffffff" />
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="card">
          <h3>React Calculator</h3>
          <p>Calculator with dark & light mode using React.</p>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section">
        <h2>Experience</h2>
        <div className="card">
          <h3>IT Intern – RF Foundation</h3>
          <p>Worked on web development tasks and Git collaboration.</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <form className="contact-form">
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message" rows="5"></textarea>
          <button>Send Message</button>
        </form>
      </section>

      <footer>© 2025 Mehak Asija</footer>
    </div>
  );
}

function Skill({ name, color }) {
  return (
    <div
      className="skill-box"
      style={{ borderColor: color }}
      onClick={() => window.open("https://www.google.com/search?q=" + name)}
    >
      <span style={{ color }}>{name}</span>
    </div>
  );
}
