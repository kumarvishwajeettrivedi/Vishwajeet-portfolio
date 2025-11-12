import React, { useState } from "react";
import "./sidepannel.css";
import fallingImg from "../assets/avatar-main.png"; // your image path

export default function SidePanel() {
  const [showSnackbar, setShowSnackbar] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("vishwajeet.7t@gmail.com");
    setShowSnackbar(true);
    setTimeout(() => setShowSnackbar(false), 2500);
  };

  return (
    <>
      <div className="sidepanel">
        <div className="sidepanel-inner">
        
          <div className="avatar-wrapper">
            <img src={fallingImg} alt="Profile" className="sidepanel-img" />
          </div>

          <h2 className="sidepanel-name">Vishwajeet Kumar</h2>
          <p className="sidepanel-location">Delhi, India</p>

          <div className="sidepanel-edu">
            <h3>B.Tech</h3>
            <p>NIT SIKKIM &nbsp;•&nbsp; 2025</p>
          </div>

          <p className="sidepanel-tagline">Let’s Build Something together.</p>

          <div className="sidepanel-buttons">
            <a
              href="https://www.linkedin.com/in/vishwajeet-kumar-5b7530242/"
              target="_blank"
              rel="noopener noreferrer"
              className="sidepanel-btn"
            >
              <i className="fa-brands fa-linkedin"></i> LinkedIn
            </a>

            <button onClick={handleCopyEmail} className="sidepanel-btn">
              <i className="fa-solid fa-envelope"></i> Email
            </button>

            <a
              href="https://github.com/kumarvishwajeettrivedi/"
              target="_blank"
              rel="noopener noreferrer"
              className="sidepanel-btn"
            >
              <i className="fa-brands fa-github"></i> GitHub
            </a>
            <p>@vishwajeet-2025</p>
          </div>
        </div>
      </div>

      {/* Snackbar Notification */}
      {showSnackbar && <div className="snackbar">📋 Email copied!</div>}
    </>
  );
}
