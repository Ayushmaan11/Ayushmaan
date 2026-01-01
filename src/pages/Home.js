import React from 'react';
import './Home.css';

const Home = ({ setCurrentSection }) => {
  const stats = [
    { number: "1,518", label: "PROJECTS COMPLETED" },
    { number: "7", label: "YEARS EXPERIENCE" },
    { number: "243", label: "HAPPY CLIENTS" }
  ];

  const services = [
    { title: "ART DIRECTION", description: "Creative vision and brand storytelling" },
    { title: "WEBDESIGN (UX/UI)", description: "User-centered digital experiences" },
    { title: "WEB DEVELOPMENT", description: "Clean, efficient code implementation" }
  ];

  return (
    <section className="home">
      <div className="container">
        {/* Main Header - Big Profession Heading */}
        <div className="main-header">
          <h1 className="main-title">FULL STACK DEVELOPER | AI GENERALIST</h1>
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Navigation Row - Exactly like the reference */}
        <div className="navigation-row">
          <div className="nav-buttons">
            <span className="nav-button" onClick={() => setCurrentSection('about')}>[ ABOUT ME ]</span>
            <span className="nav-button" onClick={() => setCurrentSection('projects')}>[ WORKS ]</span>
            <span className="nav-button" onClick={() => setCurrentSection('services')}>[ SERVICES ]</span>
            <span className="nav-button" onClick={() => setCurrentSection('connect')}>[ CONNECT ]</span>
          </div>
          <button 
            className="contact-me-btn"
            onClick={() => setCurrentSection('contact')}
          >
            CONTACT ME
          </button>
        </div>

        {/* Content Section */}
        <div className="content-section">
          <div className="location-info">
            <div className="location-label">BASED IN UKRAINE</div>
          </div>
          
          <div className="services-list">
            {services.map((service, index) => (
              <div key={index} className="service-item">
                <div className="service-title">/{service.title}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;