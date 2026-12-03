
import React from "react";
import useHome from "../hooks/useHome";

import AppHeader from "./AppHeader";
import ConnectionStatus from "./ConnectionStatus";
import DeviceRegistration from "./DeviceRegistration";
import DeviceList from "./DeviceList";
import FileSender from "./FileSender";
import FileReceiver from "./FileReceiver";
import HeroSection from "./HeroSection";
import Footer from "./Footer";

const Home = () => {
  const {
    devices,
    deviceName,
    setDeviceName,
    mySocketId,
    serverConnected,

    connectionStatus,
    channelOpen,

    selectedFile,
    setSelectedFile,
    sendProgress,
    setSendProgress,

    receiveStatus,
    receivedFile,

    registerDevice,
    connectToDevice,
    handleSendFile,
    disconnectPeer,
  } = useHome();

  return (
    <div className="app">
      <AppHeader serverConnected={serverConnected} />

      <main>
        {/* Hero Section */}
        <HeroSection />

        {/* Connection Status */}
        <ConnectionStatus
          serverConnected={serverConnected}
          connectionStatus={connectionStatus}
          channelOpen={channelOpen}
          disconnectPeer={disconnectPeer}
        />

        {/* Connected Devices */}
        <section className="workspace-section" id="devices">
          <div className="section-heading">
            <span className="section-eyebrow">
              YOUR WORKSPACE
            </span>

            <h2>Connected devices</h2>

            <p>
              Discover and connect your nearby devices.
            </p>
          </div>

          <DeviceRegistration
            deviceName={deviceName}
            setDeviceName={setDeviceName}
            registerDevice={registerDevice}
            serverConnected={serverConnected}
          />

          <DeviceList
            devices={devices}
            mySocketId={mySocketId}
            serverConnected={serverConnected}
            connectToDevice={connectToDevice}
          />
        </section>

        {/* File Transfer Workspace */}
        <section className="transfer-section" id="transfers">
          <div className="section-heading">
            <span className="section-eyebrow">
              FILE EXCHANGE
            </span>

            <h2>Transfer workspace</h2>

            <p>
              Send and receive files between connected devices.
            </p>
          </div>

          <div className="transfer-grid">
            {/* Send Files */}
            <div className="transfer-card">
              <FileSender
                selectedFile={selectedFile}
                setSelectedFile={setSelectedFile}
                sendProgress={sendProgress}
                setSendProgress={setSendProgress}
                channelOpen={channelOpen}
                handleSendFile={handleSendFile}
              />
            </div>

            {/* Receive Files */}
            <div className="transfer-card">
              <FileReceiver
                receiveStatus={receiveStatus}
                receivedFile={receivedFile}
              />
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
};

export default Home;
