import React from "react";
import "./projects.css";
import { FiArrowUpRight } from "react-icons/fi";

import grozoImg from "../../assets/projects/grozo-screen.png";
import dashoImg from "../../assets/projects/dasho-img.png";
import Wanderwise from "../../assets/projects/wanderwise.png";
import iotHomeImg from "../../assets/projects/cryptomeetupi.png";
import Inventorymaker from "../../assets/projects/biginventorymaker.png";
import kaywa from "../../assets/projects/kaywa.png";
import Rover from "../../assets/projects/agriculturerover.jpeg";
import facedetection from "../../assets/projects/facedetection.png";
const projects = [
    {
        title: "Dasho Logistics Platform",
        desc: "A unified logistics and delivery automation platform for local transporters and vendors. Features real-time tracking, automated delivery routing, partner dashboards, and payment integrations.",
        image: dashoImg,
        gallery: [dashoImg, dashoImg, dashoImg],
        tools: [
            "Flutter",
            "Kotlin",
            "TypeScript",
            "PostgreSQL",
            "Firebase",
            "LRU Caching",
            "Socket.io",
            "Zoho",
            "Razorpay",
            "AWS",
            "Google Maps API",

        ],
        live: "https://dasho.in/x",
        details: "https://dasho.in",
    },
    {
        title: "Grozo",
        desc: "Grozo is a community-driven grocery and food delivery app that transformed local shopping in Ravangla, Sikkim enabling seamless doorstep deliveries, reliable service, and completing over 20K successful orders with strong community trust.",
        image: grozoImg,
        gallery: [grozoImg, dashoImg, Wanderwise],
        tools: ["Flutter", "Node.js", "PostgreSQL", "Firebase", "Google Maps API"],
        live: "https://drive.usercontent.google.com/download?id=1ZxfqJ8r0fPM5XcgXaksmc6GUCenjn90u&export=download&authuser=0",
        details: "https://important-lizard-b4c.notion.site/GroZo-Grocery-Delivery-App-1706ee77329d8087aaebcbccbf9b8132",
    },
    {
        title: "WanderWise – Your Smart Travel Companion",
        desc: "WanderWise, the ultimate AI-powered travel assistant that simplifies planning your next adventure. Whether you're preparing for a quick weekend getaway or a grand month-long journey, WanderWise creates the perfect itinerary tailored to your needs.",
        image: Wanderwise,
        gallery: [Wanderwise, dashoImg, iotHomeImg],
        tools: [
            "Next.js",
            "TypeScript",
            "LangChain",
            "OpenAI API",
            "PostgreSQL",
            "Redis",
            "Tailwind CSS",
            "Google Maps API"
        ],
        github: "https://github.com/kumarvishwajeettrivedi/wanderWise",
        details: "https://important-lizard-b4c.notion.site/WanderWise-AI-Powered-Travel-Recommendation-System-1706ee77329d80898f12c32afa2e43f9",
    },
    {
        title: "Crypto Meets UPI: Unified Payment",
        desc: "The Crypto Meets UPI project demonstrates the integration of cryptocurrency transactions with India's Unified Payments Interface (UPI) system. This innovation bridges the gap between decentralized digital assets and a centralized real-time payment system",
        image: iotHomeImg,
        gallery: [iotHomeImg, grozoImg, dashoImg],
        "tools": [
            "React.js",
            "Node.js",
            "Express.js",
            "Ethers.js",
            "MetaMask SDK",
            "Razorpay API",
            "Firebase",
            "MongoDB"
        ],
        github: "https://github.com/kumarvishwajeettrivedi/Crypto-meets-Upi",
        details: "https://www.youtube.com/watch?v=lcqFakn2maM&t=235s",
    },
    {
        title: "The Big Inventory Maker",
        desc: "The Big Inventory Maker is a smart Python-based automation tool that quickly generates large product inventories fetching images, creating descriptions, and producing ready-to-use JSON files for instant database integration.",
        image: Inventorymaker,
        gallery: [Inventorymaker, grozoImg, dashoImg],
        "tools": [
            "Python",
            "Google Search Engine API",
            "Gemini API",
            "AWS S3",
        ],
        github: "https://github.com/kumarvishwajeettrivedi/The_Big_inventory_Maker",
        details: "https://important-lizard-b4c.notion.site/The-Big-Inventory-Maker-2a86ee77329d80a7b676deed420ff314?pvs=73",
    },
    {
        title: "Kaywa",
        desc: "Kaywa is a free, AI-moderated video meet and chat platform that connects people through shared interests enabling meaningful, safe, and engaging conversations for everyone.",
        image: kaywa,
        gallery: [iotHomeImg, grozoImg, dashoImg],
        "tools": ["Next.js", "TypeScript", "WebRTC", "Socket.io", "Firebase", "Tailwind CSS", "Ollama", "TURN/STUN Servers"],
        live: "https://kaywa.vercel.app/",
        github: "https://github.com/kumarvishwajeettrivedi/Kaywa",
        details: "https://important-lizard-b4c.notion.site/Kaywa-2a86ee77329d80ad953ede79b014a5d6?pvs=73",
    },
    {
        title: "face-detection-greeting-system",
        desc: "The Face Detection Greeting System is an AI-driven vision project that identifies faces in real time and greets users by name, combining OpenCV, DeepFace, and TensorFlow on Raspberry Pi for smart, personalized interactions.",
        image: facedetection,
        gallery: [iotHomeImg, grozoImg, dashoImg],
        "tools": ["Python", "OpenCV", "DeepFace", "TensorFlow", "Flask", "HTML", "CSS", "JavaScript", "Raspberry Pi", "Pillow", "Matplotlib"],
        github: "https://github.com/kumarvishwajeettrivedi/face-detection-greeting-system",
        details: "https://www.notion.so/Face-Detection-and-Greeting-System-1706ee77329d80c584a2ec0a1c11b0c8",
    },
    {
        title: "Autonomous_Agricultural_Rover",
        desc: "The Autonomous Agricultural Rover is an AI-driven system designed to assist farmers through intelligent automation of soil analysis, crop health monitoring, and precision pesticide spraying. It detects crop types and health conditions using real-time image processing and machine learning, generating actionable insights to enhance yield and sustainable farming efficiency.",
        image: Rover,
        gallery: [iotHomeImg, grozoImg, dashoImg],
        "tools": [
            "Arduino",
            "ESP32-CAM",
            "Python",
            "C/C++",
            "TensorFlow",
            "OpenCV",
            "Pandas",
            "Matplotlib",
            "Soil Moisture & pH Sensors",
            "Motor Driver",
            "Flask Server"
        ],
        github: "https://github.com/kumarvishwajeettrivedi/Autonomous_Agricultural_Rover",
        details: "https://important-lizard-b4c.notion.site/Autonomous-Agricultural-Rover-2a86ee77329d806eb4c6fc15941fcd9f",
    },
];

export default function Projects() {
    return (
        <section className="projects-section" id="projects">
            <h2 className="projects-title">Projects</h2>

            <div className="projects-grid">
                {projects.map((project, index) => (
                    <div key={index} className="project-card">
                        <div className="project-image">
                            <img src={project.image} alt={project.title} />
                        </div>

                        <div className="project-content">
                            {/* Title and Details Button on same line */}
                            <div className="project-header">
                                <h3 className="project-title">{project.title}</h3>

                                {project.details && (
                                    <a
                                        href={project.details}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-details"
                                    >
                                        Details <FiArrowUpRight className="arrow-icon" />
                                    </a>
                                )}
                            </div>

                            {/* Buttons for Live and GitHub */}
                            <div className="project-buttons top-buttons">
                                {project.live && (
                                    <a
                                        href={project.live}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-live"
                                    >
                                        Live <FiArrowUpRight className="arrow-icon" />
                                    </a>
                                )}
                                {project.github && (
                                    <a
                                        href={project.github}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="btn-code"
                                    >
                                        Github <FiArrowUpRight className="arrow-icon" />
                                    </a>
                                )}
                            </div>

                            <p className="project-desc">{project.desc}</p>

                            <div className="project-tools">
                                {project.tools.map((tool, i) => (
                                    <span key={i} className="tool-chip1">
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
