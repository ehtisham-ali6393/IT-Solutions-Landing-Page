import React, { useState } from 'react';
import './teams_block.css';
import { FaArrowLeft, FaArrowRight } from "react-icons/fa";

function Teams() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cardWidth = 280; // 250px card width + 10px gap
  const totalCards = 6; // Total number of team members
  const visibleCards = 4; // Number of cards visible at once

  const handleNext = () => {
    if (currentIndex < totalCards - visibleCards) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="teams-block">
      <div className="header-container-teams">
        <h1 className="title-header-teams">Meet Our Team</h1>
        <div className="button-container-teams">
          <button className="button-box" onClick={handlePrev}>
            <FaArrowLeft />
          </button>
          <button className="button-box" onClick={handleNext}>
            <FaArrowRight />
          </button>
        </div>
      </div>

      <div className="card-container-teams-wrapper">
        <div
          className="card-container-teams"
          style={{
            transform: `translateX(-${currentIndex * cardWidth}px)`,
            transition: 'transform 0.3s ease-in-out'
          }}
        >
          <div className="card-box-teams">
            <div className="card-box-top"></div>
            <div className="card-box-lower">
              <h2 className="text-lower">John H Doe</h2>
              <p className="para-lower">CEO</p>
            </div>
          </div>

          <div className="card-box-teams">
            <div className="card-box-top"></div>
            <div className="card-box-lower">
              <h2 className="text-lower">Emma Russel</h2>
              <p className="para-lower">Creative Director</p>
            </div>
          </div>

          <div className="card-box-teams">
            <div className="card-box-top"></div>
            <div className="card-box-lower">
              <h2 className="text-lower">Michael Angelo</h2>
              <p className="para-lower">Senior Graphic Designer</p>
            </div>
          </div>

          <div className="card-box-teams">
            <div className="card-box-top"></div>
            <div className="card-box-lower">
              <h2 className="text-lower">Donatello</h2>
              <p className="para-lower">UI/UX Designer</p>
            </div>
          </div>

          <div className="card-box-teams">
            <div className="card-box-top"></div>
            <div className="card-box-lower">
              <h2 className="text-lower">Heidi Clum</h2>
              <p className="para-lower">UI/UX Designer</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}

export default Teams;
