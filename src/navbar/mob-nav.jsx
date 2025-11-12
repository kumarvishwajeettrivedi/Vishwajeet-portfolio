import React from "react";
import "./mob-nav.css";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { SiLeetcode } from "react-icons/si";
import { MdEmail } from "react-icons/md";

const MobileNavbar = () => {
  return (
    <div className="mobileNav">
      <div className="mobileNav-top">
        <div className="mobile-info">
          <h1 className="mobile-name">Vishwajeet Kumar</h1>
          <div className="mobile-subinfo">
            <p className="mobile-location">Delhi, India .</p>
            <p className="mobile-role">Software Developer</p>
          </div>
        </div>
      </div>

      <div className="mobile-icons">
        <a
          href="https://github.com/kumarvishwajeettrivedi"
          target="_blank"
          rel="noopener noreferrer"
          className="icon-circle github"
        >
          <FaGithub className="icon" />
        </a>

        <a
          href="https://www.linkedin.com/in/vishwajeet-kumar-5b7530242/"
          target="_blank"
          rel="noopener noreferrer"
          className="icon-circle linkedin"
        >
          <FaLinkedin className="icon" />
        </a>

        <a
          href="https://leetcode.com/u/vishwajeet_trivedi/"
          target="_blank"
          rel="noopener noreferrer"
          className="icon-circle leetcode"
        >
          <SiLeetcode className="icon" />
        </a>

        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=vishwajeet.7t@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="icon-circle email"
        >
          <MdEmail className="icon" />
        </a>
      </div>
    </div>
  );
};

export default MobileNavbar;
