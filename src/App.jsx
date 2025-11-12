import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CapsuleNavbar from "./navbar/navbar";
import MobileNavbar from "./navbar/mob-nav";
import "./App.css";
import Intro from "./maincontent/maincontent";
import FallingImage from "./maincontent/animation";
import elapse3 from "./assets/elapse3.png";
import elipseSmall1 from "./assets/elipse2.png";
import elipse1 from "./assets/elipse1.png";
import elipse2 from "./assets/elipse-small1.png";
import BottomScreen from "./bottomscreen/bottomscreen";
import ProjectDetails from "./bottomscreen/pages/projectdetails";

function App() {
  return (
    <Router>
      <div className="app-container">
        <div className="background-wrapper">
          <img src={elapse3} alt="Background 1" className="bg-img img1" />
          <img src={elipseSmall1} alt="Background 2" className="bg-img img2" />
          <img src={elipse1} alt="Background 3" className="bg-img1 img3" />
          <img src={elipse2} alt="Background 4" className="bg-img img4" />
        </div>

        <Routes>
          {/* 🏠 Home (your original setup) */}
          <Route
            path="/"
            element={
              <>
                <Intro />
                <FallingImage />
                <CapsuleNavbar />
                <MobileNavbar />
                <BottomScreen />
              </>
            }
          />

          {/* 📄 Project Details Page */}
          <Route path="/project-details" element={<ProjectDetails />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
