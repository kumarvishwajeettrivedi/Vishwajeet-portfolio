import React from 'react';
import './maincontent.css';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { SiLeetcode } from 'react-icons/si';
import { MdEmail } from 'react-icons/md';

const Intro = () => {
  return (
    <div className="container">
      <h1 className="name">Vishwajeet</h1>
      <h2 className="title">I’m a Software Developer</h2>
      <p className="desc">
        Expertise in web, apps and AI tools with strong <br />
        focus on Architecture, Design and Scalability.
      </p>

      {/* Social Circles */}
      <div className="social-wrapper">
        <a
          href="https://github.com/kumarvishwajeettrivedi"
          target="_blank"
          rel="noopener noreferrer"
          className="circle github"
        >
          <FaGithub className="icon" />
        </a>

        <a
          href="https://www.linkedin.com/in/vishwajeet-kumar-5b7530242/"
          target="_blank"
          rel="noopener noreferrer"
          className="circle linkedin"
        >
          <FaLinkedin className="icon" />
        </a>

        <a
          href="https://leetcode.com/u/vishwajeet_trivedi/"
          target="_blank"
          rel="noopener noreferrer"
          className="circle leetcode"
        >
          <SiLeetcode className="icon" />
        </a>

        {/* ✅ Opens Gmail compose directly */}
        <a
          href="https://mail.google.com/mail/?view=cm&fs=1&to=vishwajeet.7t@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="circle email"
        >
          <MdEmail className="icon" />
        </a>
      </div>
    </div>
  );
};

export default Intro;
