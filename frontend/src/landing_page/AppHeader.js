
import React from "react";
import "./AppHeader.css";

const AppHeader = ({ serverConnected }) => {
  return (
    <header className="app-header">
      <a href="/" className="header-brand">
        <div className="brand-logo">⇄</div>
        <span className="brand-name">File Transfer</span>
      </a>

      <nav className="header-navigation">
        <a href="#how-it-works">How it works</a>
        <a href="#devices">Devices</a>
        <a href="/about">About</a>
      </nav>

      <div className="header-actions">
        <div
          className={`server-indicator ${
            serverConnected ? "is-online" : "is-offline"
          }`}
        >
          <span className="server-dot"></span>
          <span>
            {serverConnected ? "Server Online" : "Connecting..."}
          </span>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;
