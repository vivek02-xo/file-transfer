
import React from "react";
import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <div className="hero-label">
          <span>✦</span> PEER-TO-PEER FILE SHARING
        </div>

        <h1>
          Move Files.
          <br />
          <span>Not Limitations.</span>
        </h1>

        <p>
          Share files directly between your devices.
          Fast, simple and hassle-free.
        </p>

        <div className="hero-actions">
          <a href="#devices" className="hero-primary-btn">
            Start Sharing <span>→</span>
          </a>

          <a href="#how-it-works" className="hero-secondary-btn">
            <span className="play-icon">▶</span>
            How it works
          </a>
        </div>
      </div>

      <div className="hero-visual">
        <div className="orbit orbit-one"></div>
        <div className="orbit orbit-two"></div>

        <div className="device-illustration laptop-illustration">
          <div className="laptop-screen">
            <span>FT</span>
          </div>
          <div className="laptop-base"></div>
        </div>

        <div className="device-illustration phone-illustration">
          <div className="phone-screen">
            <span>FT</span>
          </div>
        </div>

        <div className="device-illustration tablet-illustration">
          <div className="tablet-screen">
            <span>FT</span>
          </div>
        </div>

        <div className="floating-file file-one">▧</div>
        <div className="floating-file file-two">▤</div>
        <div className="floating-file file-three">▷</div>

        <div className="network-glow"></div>
      </div>
    </section>
  );
};

export default HeroSection;
