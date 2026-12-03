import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "./App.css";
import Home from "./landing_page/Home";
import About from "./landing_page/About";
import HowItWork from "./landing_page/HowItWork";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/how-it-works" element={<HowItWork/>} />
        
      </Routes>
    </BrowserRouter>
  );
};

export default App;
