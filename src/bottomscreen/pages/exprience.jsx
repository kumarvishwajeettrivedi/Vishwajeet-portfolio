import React from "react";
import { ArrowUpRight } from "lucide-react";
import "./exprience.css";

const experiences = [
  {
    year: "Jul 2025 – Present",
    title: "Software Development Engineer II",
    company: "Logizee Solutions LLP (Dasho)",
    location: "Pune, India",
    link: "https://dasho.in",
    description: [
      "Built a scalable logistics platform using TypeScript, Kotlin, Swift, and Flutter with event-driven queues and auto-scaling clusters.",
      "Improved ML-driven automation for demand prediction, delivery assignment, and real-time partner dashboards.",
      "Implemented reverse-index search, secure payments (Zoho, Razorpay), and CI/CD pipelines with canary deployments."
    ]
  },
  {
    year: "Feb 2024 – Jul 2025",
    title: "Software Development Engineer",
    company: "Eduvanz Financing Pvt. Ltd (Wizr)",
    location: "Mumbai, India (Remote)",
    link: "https://www.wizr.in/",
    description: [
      "Integrated OpenAI and Monster APIs in TypeScript backend to improve search relevance and caching via Redis.",
      "Developed responsive pages using Next.js, React, and TypeScript from Figma designs.",
      "Built an AI-powered career chatbot using Spring Boot, LangChain, and FastAPI."
    ]
  },
  {
    year: "Sep 2024 – Jan 2025",
    title: "Freelance Software Development Engineer",
    company: "Grozo (Grocery Delivery App)",
    location: "Sikkim, India",
    link: "https://important-lizard-b4c.notion.site/GroZo-Grocery-Delivery-App-1706ee77329d8087aaebcbccbf9b8132",
    description: [
      "Developed real-time delivery app using Node.js, Flutter, and Redis, managing 6K+ orders in 2 months.",
      "Integrated live tracking with Mapbox and dynamic pricing logic.",
      "Improved API response time by 30% via caching and load-balanced Express servers."
    ]
  },
  {
    year: "Jun 2024 – Aug 2024",
    title: "Junior Embedded & IoT Engineer",
    company: "9Pointers Tech Pvt. Ltd",
    location: "Jaipur, India",
    link: "https://www.9pointers.com/",
    description: [
      "Built face detection system using OpenCV and TensorFlow, deployed on Raspberry Pi.",
      "Integrated ESP32-based home automation synced with Google Home APIs.",
      "Deployed Python FastAPI + MQTT backend for real-time IoT data sync."
    ]
  },
  {
    year: "Dec 2023 – Apr 2024",
    title: "Software Development Engineer Intern",
    company: "Valley Eduventure",
    location: "Uttarakhand, India (Remote)",
    link: "https://educationvalley.co.in/",
    description: [
      "Developed React Native app to connect underprivileged schools with donors.",
      "Added real-time messaging and Firebase notifications.",
      "Improved scheduling reliability by 40% through automated coordination."
    ]
  },
  {
    year: "Jul 2023 – Aug 2023",
    title: "Summer Intern",
    company: "NTPC Limited",
    location: "Kanti, Bihar, India (On-site)",
    link: "https://www.ntpc.co.in/",
    description: [
      "Worked on switchgear protection systems in a live thermal power plant.",
      "Assisted engineers with troubleshooting and maintenance operations."
    ]
  }
];

const ExperienceTimeline = () => {
  return (
    <div className="timeline-wrapper">
      <div className="timeline">
        <h1 className="timeline-title">Experience</h1>
        <div className="timeline-line"></div>

        {experiences.map((exp, index) => (
          <div key={index} className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content fade-in">
              <span className="timeline-year">{exp.year}</span> 
              <h3>{exp.title}</h3>
              <p className="timeline-company">
                {exp.company} · <span>{exp.location}</span>
              </p>

              <ul>
                {exp.description.map((point, i) => (
                  <li key={i}>{point}</li>
                ))}
              </ul>

              <a
                href={exp.link}
                target="_blank"
                rel="noopener noreferrer"
                className="timeline-btn"
              >
                View Company <ArrowUpRight className="arrow-icon" size={16} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExperienceTimeline;
