import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiExternalLink, FiCheckSquare, FiTool } from "react-icons/fi";
import "./projectdetails.css";

export default function ProjectDetails() {
  const { state } = useLocation();
  const navigate = useNavigate();
  const project = state?.project;

  
  if (!project) {
    return (
      <div className="project-details-error">
        <h2>Project not found</h2>
        <button onClick={() => navigate(-1)}>Go Back</button>
      </div>
    );
  }

  return (
    <div className="project-details">
      {/* Circular Back Button */}
      <button className="back-btn" onClick={() => navigate(-1)}>
        <FiArrowLeft />
      </button>
  
      <div className="project-content">
        {/* Hero Section */}
        <div className="project-hero">
          <img src={project.image} alt={project.title} />
          <div className="hero-overlay">
            <h1>{project.title}</h1>
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-live"
              >
                Live <FiExternalLink />
              </a>
            )}
            <p>{project.desc}</p>
          </div>
        </div>
  
        {/* Features & Highlights */}
        <div className="project-info">
          <div className="info-row">
            <div className="info-box features-box">
              <h3><FiCheckSquare /> Features</h3>
              <ul>
                {project.features?.map((feature, i) => (
                  <li key={i}>{feature}</li>
                ))}
              </ul>
            </div>
  
            {project.highlights && (
              <div className="info-box highlights-box">
                <h3><FiTool /> Key Technology Highlights</h3>
                <ul>
                  {project.highlights.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
  
          <h3>Tools Used</h3>
          <div className="tools">
            {project.tools.map((tool, i) => (
              <span key={i} className="tool-chip">{tool}</span>
            ))}
          </div>
  
          {(project.live || project.github) && (
            <div className="links">
              {project.live && (
                <a href={project.live} target="_blank" rel="noopener noreferrer">
                  View Live <FiExternalLink />
                </a>
              )}
              {project.github && (
                <a href={project.github} target="_blank" rel="noopener noreferrer">
                  View Code <FiExternalLink />
                </a>
              )}
            </div>
          )}
  
          {project.gallery?.length > 1 && (
            <>
              <h3>Gallery</h3>
              <div className="gallery">
                {project.gallery.map((img, i) => (
                  <img key={i} src={img} alt={`gallery-${i}`} />
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
  
}
