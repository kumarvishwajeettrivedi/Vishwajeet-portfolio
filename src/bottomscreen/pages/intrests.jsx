import React from "react";
import "./intrests.css";
import { FiArrowUpRight } from "react-icons/fi";

// 🖼️ Local image imports
import morningdown from "../../assets/projects/morningdown.png";
import aiWebImg from "../../assets/projects/n8n.png";
import landingImg from "../../assets/projects/landingpage.png";
import youtubeImg from "../../assets/projects/youtube.png";
import animationImg from "../../assets/projects/animation.png";
import websites from "../../assets/projects/websites.png";
const interests = [
  {
    title: "Graphics Design",
    img: morningdown,
    link: "https://important-lizard-b4c.notion.site/Graphic-Design-works-2a86ee77329d800ca83fed76bf3ae826?pvs=73",
  },
  {
    title: "n8n Workflows",
    img: aiWebImg,
    link: "https://github.com/kumarvishwajeettrivedi/n8n-free-workflows",
  },
  {
    title: "Websites",
    img: websites,
    link: "https://important-lizard-b4c.notion.site/Websites-2a96ee77329d8099b011fff15d6a1eec?pvs=73",
  },
 

 
];

export default function Interests() {
  return (
    <section className="interests-section" id="interests">
      <h2 className="interests-title">Beyond Code</h2>

      <div className="interests-scroll">
        {interests.map((item, index) => (
          <a
            key={index}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="interest-card"
          >
            <div
              className="interest-image"
              style={{ backgroundImage: `url(${item.img})` }}
            ></div>
            <div className="interest-info">
              <p className="interest-label">{item.title}</p>
              <FiArrowUpRight className="interest-icon" />
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
