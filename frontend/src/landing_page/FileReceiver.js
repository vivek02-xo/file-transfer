
import React from "react";

const FileReceiver = ({ receiveStatus, receivedFile }) => {
  const hasFile = Boolean(receivedFile);

  const formatFileSize = (bytes) => {
    if (typeof bytes !== "number") return "";

    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="file-receiver">
      <div className="transfer-card-heading">
        <div className="transfer-icon">↓</div>

        <div>
          <h2>Receive Files</h2>
          <p>Files shared with this device appear here.</p>
        </div>
      </div>

      {!hasFile ? (
        <div className="receive-empty-state">
          <div className="receive-empty-icon">↓</div>

          <h3>Waiting for files</h3>

          <p>
            When another device sends you a file,
            it will appear here.
          </p>

          <span className="receive-status">
            <span className="receive-status-dot"></span>
            {receiveStatus || "Ready to receive"}
          </span>
        </div>
      ) : (
        <div className="received-file">
          <div className="received-success">
            <span>✓</span>
            <span>File received</span>
          </div>

          <div className="received-file-details">
            <div className="received-file-icon">▤</div>

            <div className="received-file-info">
              <strong>{receivedFile.name}</strong>

              {typeof receivedFile.size === "number" && (
                <span>{formatFileSize(receivedFile.size)}</span>
              )}
            </div>
          </div>

          <a
            href={receivedFile.url}
            download={receivedFile.name}
            className="download-file-button"
          >
            <span>Download File</span>
            <span>↓</span>
          </a>

          {receiveStatus && (
            <p className="received-status-text">{receiveStatus}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default FileReceiver;
