// CapsuleNavbar.jsx
import React from "react";
import "./navbar.css";

const scrollInsideContainer = (container, targetId) => {
  const target = container.querySelector(`#${targetId}`);
  if (!target) return;
  const offset = target.offsetTop;
  container.scrollTo({ top: offset - 20, behavior: "smooth" });
};

const scrollToSection = (id) => {
  const bottom = document.querySelector(".bottom-screen");
  const container = document.querySelector(".bottom-right");

  if (!bottom) return;

  // ✅ If bottom sheet isn't open, open it first
  if (!bottom.classList.contains("show")) {
    window.scrollTo({
      top: window.innerHeight * 0.7,
      behavior: "smooth",
    });

    // Wait until it opens, then scroll
    const observer = new MutationObserver(() => {
      if (bottom.classList.contains("show")) {
        observer.disconnect();
        setTimeout(() => {
          const c = document.querySelector(".bottom-right");
          if (c) scrollInsideContainer(c, id);
        }, 500);
      }
    });

    observer.observe(bottom, { attributes: true, attributeFilter: ["class"] });
  } else if (container) {
    // ✅ Already open — scroll inside it
    scrollInsideContainer(container, id);
  }
};

const CapsuleNavbar = () => {
  const handleClick = (e, id) => {
    e.preventDefault();
    scrollToSection(id);
  };

  return (
    <nav className="capsule-navbar">
      <a href="#experience" onClick={(e) => handleClick(e, "experience")}>
        Experience
      </a>
      <a href="#projects" onClick={(e) => handleClick(e, "projects")}>
        Projects
      </a>
      <a href="#skills" onClick={(e) => handleClick(e, "skills")}>
        Skills
      </a>
    </nav>
  );
};

export default CapsuleNavbar;
