
import React, { useRef, useState } from "react";

const FileSender = ({
  selectedFile,
  setSelectedFile,
  sendProgress,
  setSendProgress,
  channelOpen,
  handleSendFile,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef(null);

  const selectFile = (file) => {
    if (!file) return;

    setSelectedFile(file);
    setSendProgress(0);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);

    if (!channelOpen) return;

    const file = e.dataTransfer.files?.[0];
    selectFile(file);
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(1)} KB`;

    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  return (
    <div className="file-sender">
      <div className="transfer-card-heading">
        <div className="transfer-icon">↑</div>
        <div>
          <h2>Send Files</h2>
          <p>Share files directly with another device.</p>
        </div>
      </div>

      <div
        className={`file-dropzone ${isDragging ? "dragging" : ""} ${
          !channelOpen ? "dropzone-disabled" : ""
        }`}
        onDragOver={(e) => {
          e.preventDefault();
          if (channelOpen) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => {
          if (channelOpen) fileInputRef.current?.click();
        }}
        role="button"
        tabIndex={channelOpen ? 0 : -1}
        onKeyDown={(e) => {
          if (
            channelOpen &&
            (e.key === "Enter" || e.key === " ")
          ) {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        aria-label="Choose a file or drag and drop one"
      >
        <input
          ref={fileInputRef}
          type="file"
          hidden
          onChange={(e) => {
            selectFile(e.target.files?.[0] || null);
            e.target.value = "";
          }}
          disabled={!channelOpen}
        />

        <div className="dropzone-icon">↑</div>

        <h3>
          {isDragging ? "Drop your file here" : "Drop files here"}
        </h3>

        <p>or click to browse your device</p>

        <span className="dropzone-hint">
          {channelOpen
            ? "Select a file to start sharing"
            : "Connect to another device first"}
        </span>
      </div>

      {selectedFile && (
        <div className="selected-file">
          <div className="selected-file-icon">▤</div>

          <div className="selected-file-info">
            <strong>{selectedFile.name}</strong>
            <span>{formatFileSize(selectedFile.size)}</span>
          </div>

          <button
            type="button"
            className="remove-file-button"
            onClick={() => {
              setSelectedFile(null);
              setSendProgress(0);
            }}
            disabled={!channelOpen}
            aria-label="Remove selected file"
          >
            ×
          </button>
        </div>
      )}

      <button
        className="send-file-button"
        onClick={handleSendFile}
        disabled={!channelOpen || !selectedFile}
      >
        <span>Send File</span>
        <span>→</span>
      </button>

      {sendProgress > 0 && (
        <div className="transfer-progress">
          <div className="progress-label">
            <span>Transfer progress</span>
            <strong>{sendProgress}%</strong>
          </div>

          <div className="progress-track">
            <div
              className="progress-fill"
              style={{ width: `${sendProgress}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default FileSender;
