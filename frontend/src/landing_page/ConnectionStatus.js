
import React from "react";
import "./ConnectionStatus.css";

const ConnectionStatus = ({
  serverConnected,
  connectionStatus,
  channelOpen,
  disconnectPeer,
}) => {
  return (
    <section className="connection-overview">
      <div className="connection-item">
        <span
          className={`connection-indicator ${
            serverConnected ? "status-online" : "status-offline"
          }`}
        />

        <div className="connection-info">
          <span className="connection-label">SIGNALING SERVER</span>
          <strong>
            {serverConnected ? "Connected" : "Connecting..."}
          </strong>
        </div>
      </div>

      <div className="connection-divider" />

      <div className="connection-item">
        <span
          className={`connection-indicator ${
            channelOpen ? "status-online" : "status-idle"
          }`}
        />

        <div className="connection-info">
          <span className="connection-label">PEER CONNECTION</span>
          <strong>
            {channelOpen ? "Device Connected" : connectionStatus || "Not connected"}
          </strong>
        </div>
      </div>

      {channelOpen && (
        <button
          className="connection-disconnect"
          onClick={disconnectPeer}
        >
          Disconnect <span>×</span>
        </button>
      )}
    </section>
  );
};

export default ConnectionStatus;
