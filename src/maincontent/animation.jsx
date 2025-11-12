import React from "react";
import "./animation.css";
import fallingImg from "../assets/desktop-img-main.png"; // your image path

const FallingImage = () => {
  return (
    <div className="falling-wrapper">
      <img src={fallingImg} alt="bottom right" className="falling-img" />
    </div>
  );
};

export default FallingImage;
