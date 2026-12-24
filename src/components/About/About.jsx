
import React from "react";
import {
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  UsersThree,
  Lightbulb,
} from "@phosphor-icons/react";

import "./About.css";

import herosectioncarl from "../../assets/artsandscience.webp";
import artsandscience from "../../assets/herosectioncarl.webp";


// Add your image imports here:
// herosectioncarl.webp
// artsandscience.webp

const aboutFeatures = [
  {
    title: "Academic Excellence",
    description:
      "Build knowledge and develop the skills needed to create a strong foundation for the future.",
    icon: BookOpen,
  },
  {
    title: "Women Empowerment",
    description:
      "Encourage young women to discover their strengths, build confidence and become independent.",
    icon: GraduationCap,
  },
  {
    title: "Beyond the Classroom",
    description:
      "Create opportunities to explore interests, develop talents and gain meaningful experiences.",
    icon: UsersThree,
  },
  {
    title: "Learn. Lead. Thrive.",
    description:
      "Inspire every learner to take initiative, embrace opportunities and shape a better future.",
    icon: Lightbulb,
  },
];

const About = () => {
  return (
    <section className="tcasw-about" aria-label="About TCASW">
      <div className="tcasw-about-container">

        {/* CENTRED INTRO */}

        <div className="tcasw-about-intro">
          <h2>
            Empowering Young Women
            <br />
            <span>For Tomorrow.</span>
          </h2>

          <p>
            We believe in empowering young women through
            education that goes beyond the classroom. With
            knowledge, discipline, and opportunity, we nurture
            confident minds and inspire students to shape a
            better future. Every learner deserves the
            opportunity to Learn, Lead, Thrive.
          </p>
        </div>

        {/* CONTENT */}

        <div className="tcasw-about-content-layout">

          {/* LEFT IMAGE SECTION */}

          <div className="tcasw-about-gallery">

            <div className="tcasw-about-image-main">
              <img
                src={herosectioncarl}
                alt="Thiravium College campus"
                loading="lazy"
              />
            </div>

            <div className="tcasw-about-image-secondary">
              <img
                src={artsandscience}
                alt="Arts and Science education at TCASW"
                loading="lazy"
              />
            </div>

          </div>

          {/* RIGHT FEATURE CARDS */}

          <div className="tcasw-about-right">
            <div className="tcasw-about-feature-list">

              {aboutFeatures.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    className="tcasw-about-feature"
                    key={feature.title}
                  >
                    <div className="tcasw-about-feature-icon">
                      <Icon size={19} weight="regular" />
                    </div>

                    <div className="tcasw-about-feature-content">
                      <h3>{feature.title}</h3>
                      <p>{feature.description}</p>
                    </div>

                    <span className="tcasw-about-feature-arrow">
                      <ArrowUpRight size={19} />
                    </span>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default About;
