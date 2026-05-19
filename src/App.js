import React, { Component } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./components/Navbar";
import WeaponsPage from "./pages/WeaponsPage";
import PvPPage from "./pages/PvPPage";
import PlayersPage from "./pages/PlayersPage";
import HomePage from "./pages/HomePage";
class App extends Component {
  render() {
    return (
      <Router>
        {/* TOP TITLE */}
        <div className="topbar">
          <h1>Babo MC</h1>
          <img
            src="./images/minecraft.png"
            alt="logo"
            className="topbar-logo"
          />
        </div>
        {/* MAIN LAYOUT */}
        <div className="layout">
          {/* LEFT NAVBAR */}
          <Navbar />
          {/* MAIN CONTENT */}
          <div className="main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/weapon" element={<WeaponsPage />} />
              <Route path="/pvp" element={<PvPPage />} />
              <Route path="/players" element={<PlayersPage />} />
            </Routes>
          </div>
          {/* RIGHT SIDEBAR IMAGE */}
          <div className="sidebar">
            <img src="/images/sidebar.jpg" alt="sidebar" />
          </div>
        </div>
      </Router>
    );
  }
}

export default App;