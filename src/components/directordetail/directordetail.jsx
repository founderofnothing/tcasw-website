import React from "react";
import "./directordetail.css";
// import director from "../../../assets/Director.jpg";

import director from "../../assets/Director.jpg";


// Director.jpg

const DirectorDetail = () => {
  const welcomeMessage =
    "It gives me great pleasure to welcome you to Thiravium Group of Institutions, where knowledge grows, aspirations take shape, and futures are built with care.";

  const educationMessage =
    "At Thiravium Group of Institutions, we believe education is not just about books and classrooms. It is about building confidence, character, and preparing students for the modern world. Our institution was founded to provide quality education and better opportunities for students in this region.";

  const visionMessage =
    "We provide a learning environment that encourages curiosity, innovation, and excellence. Every student is guided to discover their talents and grow into a confident, responsible, and successful individual.";

  return (
    <section className="director-editorial" data-nav="light">
      <div className="director-editorial-portrait">
        <img
          src={director}
          alt="Dr. P. Immanuel Judah, Director of Thiravium Group of Institutions"
          className="director-editorial-image"
          loading="eager"
        />

        <div className="director-editorial-identity">
          <h1>
            Dr. P.
            <br />
            <strong>Immanuel Judah</strong>
          </h1>
          <p>MBBS., MDRD.,</p>
        </div>
      </div>

      <div className="director-editorial-content">
        <div className="director-editorial-kicker">
          <span />
          <p>A MESSAGE FROM OUR DIRECTOR</p>
        </div>

        <div className="director-editorial-quote">
          <span className="director-editorial-quote-mark">“</span>
          <h2>
            It gives me great pleasure to welcome you to Thiravium Group of
            Institutions.
            <span>
              {" "}Where knowledge grows, aspirations take shape, and futures
              are built with care.
            </span>
          </h2>
        </div>

        <div className="director-editorial-supporting">
          <p>{educationMessage}</p>
          <p>{visionMessage}</p>
        </div>
      </div>
    </section>
  );
};

export default DirectorDetail;
