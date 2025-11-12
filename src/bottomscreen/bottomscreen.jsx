import React, { useEffect, useState } from "react";
import "./bottomscreen.css";
import SidePanel from "./sidepannel";
import ExperienceTimeline from "./pages/exprience";
import Projects from "./pages/projects";
import Skills from "./pages/skill";
import Interests from "./pages/intrests";

const BottomScreen = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const triggerPoint = window.innerHeight * 0.55;
      setShow(scrollY > triggerPoint);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`bottom-screen ${show ? "show" : ""}`}>
      <div className="bottom-left">
        <SidePanel />
      </div>

      <div className="bottom-right">
        <div className="scrollable-content">
          <section id="experience"><ExperienceTimeline /></section>
          <section id="projects"><Projects /></section>
          <section id="skills"><Skills /></section>
          <Interests />
        </div>
      </div>


    </div>
  );
};

export default BottomScreen;
