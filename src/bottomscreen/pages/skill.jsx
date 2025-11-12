import React from "react";
import "./skill.css";
import {
  Code2,
  Server,
  Globe,
  Database,
  Cloud,
  Cpu,
  Workflow,
  Wrench,
} from "lucide-react";

const skillsData = [
  {
    title: "Programming Languages",
    icon: <Code2 size={20} />,
    skills: ["Python", "Java", "TypeScript", "JavaScript", "C/C++", "Dart"],
  },
  {
    title: "Backend Development",
    icon: <Server size={20} />,
    skills: [
      "Java Spring Boot",
      "Express.js",
      "TypeScript",
      "Django",
      "FastAPI",
      "RESTful APIs",
      "GraphQL",
    ],
  },
  {
    title: "Front-End Development",
    icon: <Globe size={20} />,
    skills: [
      "React.js",
      "Next.js",
      "React Native",
      "Flutter",
      "Tailwind CSS",
      "SwiftUI",
      "Swift",
      "HTML5",
      "CSS3",
    ],
  },
  {
    title: "Databases & DevOps Tools",
    icon: <Database size={20} />,
    skills: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Firebase",
      "Redis",
      "AWS (EC2, S3)",
      "Docker",
      "Kubernetes",
      "Jenkins",
      "GitLab CI/CD",
      "Nginx",
    ],
  },
  {
    title: "Machine Learning & AI",
    icon: <Cpu size={20} />,
    skills: [
      "TensorFlow",
      "PyTorch",
      "Scikit-learn",
      "OpenAI APIs",
      "LangChain",
      "Ollama",
      "NumPy",
      "Pandas",
      "Jupyter Notebooks",
      "Data Preprocessing",
      "Model Training",
    ],
  },
  {
    title: "Automation & Workflows",
    icon: <Workflow size={20} />,
    skills: [
      "n8n",
      "Zapier",
      "Make (Integromat)",
      "Python Automation",
      "APIs Integration",
      "Scripting",
    ],
  },
  {
    title: "Tools, Design & Collaboration",
    icon: <Wrench size={20} />,
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "Figma",
      "Notion",
      "VS Code",
      "Jira",
      "Slack",
      "Linux",
      "Agile & Scrum",
    ],
  },
  {
    title: "Robotics & Electronics",
    icon: <Cpu size={20} />,
    skills: [
      "Arduino",
      "ESP32-CAM",
      "Raspberry Pi",
      "Sensor Interfacing",
      "Motor Drivers",
      "IoT Systems",
      "Embedded C/C++",
      "Circuit Design",
      "PCB Prototyping",
      "UART/I2C/SPI",
    ],
  },
  
];

export default function Skills() {
  return (
    <section className="skills-section" id="skills">
      <h2 className="skills-title">Skills</h2>

      <div className="skills-grid">
        {skillsData.map((category, index) => (
          <div key={index} className="skill-card">
            <div className="skill-header">
              <span className="skill-icon">{category.icon}</span>
              <h3>{category.title}</h3>
            </div>

            <div className="skill-chips">
              {category.skills.map((skill, i) => (
                <span key={i} className="skill-chip">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
