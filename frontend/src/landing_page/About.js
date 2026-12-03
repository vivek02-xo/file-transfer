import React from "react";
import AppHeader from "./AppHeader";
import "./About.css";

const About = () => {
  return (
    <div className="app about-page">
      <AppHeader serverConnected={false} />

      <main>
        <section className="about-intro" id="about">
          <span className="about-eyebrow">ABOUT THE PROJECT</span>
          <h1>What is File Transfer?</h1>

          <p>
            File Transfer is a browser-based application designed to make
            sharing files between devices simple, fast and convenient. Open the
            website, connect your devices and transfer files without installing
            a platform-specific desktop application.
          </p>
        </section>

        <section className="architecture-section">
          <div className="architecture-heading">
            <span className="about-eyebrow">UNDER THE HOOD</span>
            <h2>How does it work?</h2>
            <p>
              Two devices. One direct connection. A simple process powered by
              modern web technologies.
            </p>
          </div>

          <div className="architecture-flow">
            <div className="architecture-node">
              <div className="architecture-icon">01</div>
              <h3>Device Discovery</h3>
              <p>
                Devices open File Transfer and register themselves with the
                signaling server using Socket.IO.
              </p>
              <span>React + Socket.IO</span>
            </div>

            <div className="architecture-arrow">→</div>

            <div className="architecture-node">
              <div className="architecture-icon">02</div>
              <h3>Connection Setup</h3>
              <p>
                The signaling server exchanges connection information so the two
                devices can establish a WebRTC connection.
              </p>
              <span>Socket.IO + WebRTC</span>
            </div>

            <div className="architecture-arrow">→</div>

            <div className="architecture-node">
              <div className="architecture-icon">03</div>
              <h3>Direct Transfer</h3>
              <p>
                Once connected, files travel through a WebRTC DataChannel
                between the two devices.
              </p>
              <span>WebRTC DataChannel</span>
            </div>
          </div>

          <div className="architecture-note">
            <strong>Important:</strong>
            <p>
              Socket.IO handles signaling, not the actual file contents. File
              data is sent through the WebRTC DataChannel. A direct connection
              depends on network conditions and successful peer connectivity.
            </p>
          </div>
        </section>

        <section className="tech-section">
          <div className="architecture-heading">
            <span className="about-eyebrow">TECHNOLOGIES</span>
            <h2>Built with modern web technologies.</h2>
            <p>
              Each technology has a specific responsibility in making file
              sharing possible.
            </p>
          </div>

          <div className="tech-grid">
            <div className="tech-card">
              <span className="tech-number">01</span>
              <h3>React.js</h3>
              <p>
                Builds the user interface, manages device lists, file selection
                and transfer progress.
              </p>
              <span className="tech-category">FRONTEND</span>
            </div>

            <div className="tech-card">
              <span className="tech-number">02</span>
              <h3>Node.js + Express</h3>
              <p>
                Powers the backend server and handles application-side server
                operations.
              </p>
              <span className="tech-category">BACKEND</span>
            </div>

            <div className="tech-card">
              <span className="tech-number">03</span>
              <h3>Socket.IO</h3>
              <p>
                Handles device registration, presence and signaling messages
                between connected devices.
              </p>
              <span className="tech-category">REAL-TIME COMMUNICATION</span>
            </div>

            <div className="tech-card">
              <span className="tech-number">04</span>
              <h3>WebRTC</h3>
              <p>
                Establishes peer connections and provides a DataChannel for
                transferring file data.
              </p>
              <span className="tech-category">PEER-TO-PEER</span>
            </div>

            <div className="tech-card">
              <span className="tech-number">05</span>
              <h3>HTML + CSS</h3>
              <p>
                Creates the responsive interface, layouts, animations and visual
                components.
              </p>
              <span className="tech-category">WEB DESIGN</span>
            </div>
          </div>
        </section>

        <section className="deployment-section">
          <div className="architecture-heading">
            <span className="about-eyebrow">DEPLOYMENT</span>
            <h2>Running in the cloud.</h2>
            <p>
              The frontend and backend are deployed separately, allowing the
              application to serve users through a public website.
            </p>
          </div>

          <div className="deployment-grid">
            <div className="deployment-card">
              <span className="deployment-label">FRONTEND HOSTING</span>
              <h3>Vercel</h3>
              <p>
                Hosts the React application and delivers the user interface
                through the web.
              </p>
              <a
                href="https://file-sharing02xo.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                Visit frontend ↗
              </a>
            </div>

            <div className="deployment-card">
              <span className="deployment-label">BACKEND HOSTING</span>
              <h3>Render</h3>
              <p>
                Hosts the Node.js and Socket.IO server responsible for device
                discovery and signaling.
              </p>
              <a
                href="https://file-transfer-backend-v75j.onrender.com/"
                target="_blank"
                rel="noreferrer"
              >
                Visit backend ↗
              </a>
            </div>
          </div>

          <div className="deployment-note">
            <strong>How they work together</strong>
            <p>
              The frontend communicates with the backend for device discovery
              and signaling. Once a WebRTC connection is established, file data
              travels through the peer-to-peer DataChannel.
            </p>
          </div>
        </section>


<section className="future-section">
  <div className="architecture-heading">
    <span className="about-eyebrow">WHAT'S NEXT</span>
    <h2>Current limitations. Future possibilities.</h2>
    <p>
      File Transfer is an evolving project. Here are some
      areas that can make it more reliable and capable.
    </p>
  </div>

  <div className="future-grid">
    <div className="future-card">
      <span className="future-tag">CURRENT LIMITATION</span>
      <h3>Network Compatibility</h3>
      <p>
        Direct peer connections can be affected by
        firewalls, NAT configurations and network restrictions.
      </p>
    </div>

    <div className="future-card">
      <span className="future-tag">PLANNED IMPROVEMENT</span>
      <h3>STUN / TURN Support</h3>
      <p>
        Add ICE server configuration and TURN relay support
        to improve connectivity across different networks.
      </p>
    </div>

    <div className="future-card">
      <span className="future-tag">PLANNED IMPROVEMENT</span>
      <h3>Large File Handling</h3>
      <p>
        Improve file chunking, buffering and transfer
        recovery for larger files and unstable connections.
      </p>
    </div>

    <div className="future-card">
      <span className="future-tag">PLANNED IMPROVEMENT</span>
      <h3>Transfer Reliability</h3>
      <p>
        Introduce better error handling, connection
        recovery and clearer transfer status indicators.
      </p>
    </div>
  </div>
</section>

      </main>
    </div>
  );
};

export default About;
