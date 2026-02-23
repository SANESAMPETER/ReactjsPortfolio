import React from "react";
import "./Home.css";
import { FaCode, FaCogs, FaPalette, FaProjectDiagram, FaEnvelope, FaInstagram } from "react-icons/fa";
import { MdOutlineWork } from "react-icons/md";

const Home = () => {
  return (
    <div>

      {/* HOME */}
      <section id="home" className="hero">
        <h1>Building Modern Web Solutions</h1>
        <p>Full Stack Developer crafting scalable web apps with modern UI.</p>
        <a href="#projects" className="hero-btn">
          <MdOutlineWork style={{ marginRight: "8px" }} />
          View My Work
        </a>
      </section>

      {/* SERVICES */}
      <section id="services" className="section">
        <h2>Services</h2>
        <div className="card-container">
          <div className="card">
            <FaCode className="icon" />
            <h3>Web Development</h3>
            <p>Laravel, React, PHP, MySQL scalable applications.</p>
          </div>

          <div className="card">
            <FaCogs className="icon" />
            <h3>ERP Systems</h3>
            <p>Custom automation & billing workflows.</p>
          </div>

          <div className="card">
            <FaPalette className="icon" />
            <h3>UI Design</h3>
            <p>Modern responsive SaaS style interfaces.</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section dark">
        <h2>Projects</h2>
        <div className="card-container">
          <div className="card">
            <FaProjectDiagram className="icon" />
            <h3>ERP Contract System</h3>
            <p>Dynamic billing + approval workflow automation.</p>
          </div>

          <div className="card">
            <FaEnvelope className="icon" />
            <h3>Email Reminder System</h3>
            <p>Multi-timezone cron-based alert automation.</p>
          </div>

          <div className="card">
            <FaCode className="icon" />
            <h3>Hospital Management</h3>
            <p>Doctor registration & secure login system.</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <h2>Let’s Connect</h2>
        <p>Follow me on Instagram 👇</p>
        <a
          href="https://www.instagram.com/is_infinity_ninja"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-btn"
        >
          <FaInstagram style={{ marginRight: "8px" }} />
          Instagram
        </a>
      </section>

    </div>
  );
};

export default Home;