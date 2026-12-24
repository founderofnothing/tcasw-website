
import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight } from "@phosphor-icons/react";
import educationCampus from "../../assets/artsandscience.webp";
import "./EducationSection.css";

const EducationSection = ({
  imageSrc = educationCampus,
  imageAlt = "Students learning and growing at Thiravium Group of Institutions",
}) => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const inner = section.querySelector(".tcasw-education-inner");
      const heading = section.querySelector(".tcasw-education-heading");
      const copyCard = section.querySelector(".tcasw-education-copy-card");
      const copyTitle = section.querySelector(
        ".tcasw-education-copy-content h3"
      );
      const copyBody = section.querySelector(
        ".tcasw-education-copy-content p"
      );
      const imageCard = section.querySelector(
        ".tcasw-education-image-card"
      );
      const imageCaption = section.querySelector(
        ".tcasw-education-image-caption"
      );

      // Initial animation states
      gsap.set(inner, {
        autoAlpha: 0,
        scale: 0.22,
        clipPath: "inset(34% 38% round 22px)",
        transformOrigin: "center center",
      });

      gsap.set(heading, {
        autoAlpha: 0,
        y: 24,
      });

      gsap.set(copyCard, {
        autoAlpha: 0,
        y: 85,
      });

      gsap.set(copyTitle, {
        autoAlpha: 0,
        y: 20,
      });

      gsap.set(copyBody, {
        autoAlpha: 0,
        y: 14,
      });

      gsap.set(imageCard, {
        autoAlpha: 0,
        x: 110,
      });

      gsap.set(imageCaption, {
        autoAlpha: 0,
        y: 18,
      });

      // Faster, closely connected entrance sequence
      const timeline = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
        delay: 0.08,
      });

      timeline
        // Expand the section from a small square
        .to(inner, {
          autoAlpha: 1,
          scale: 1,
          clipPath: "inset(0% 0% round 0px)",
          duration: 0.8,
          ease: "power4.inOut",
        })

        // Reveal the main heading
        .to(
          heading,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.42,
          },
          "-=0.28"
        )

        // First card enters from below
        .to(
          copyCard,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.58,
          },
          "-=0.08"
        )

        // Reveal card title
        .to(
          copyTitle,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.38,
          },
          "-=0.2"
        )

        // Reveal card description
        .to(
          copyBody,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
          },
          "-=0.14"
        )

        // Image card enters from the right
        .to(
          imageCard,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.62,
          },
          "-=0.05"
        )

        // Reveal image caption
        .to(
          imageCaption,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.38,
          },
          "-=0.2"
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="tcasw-education-section"
      aria-labelledby="tcasw-education-title"
    >
      <div className="tcasw-education-inner">
        {/* Section heading */}
        <div className="tcasw-education-heading">
          <span className="tcasw-education-eyebrow">
            Learning with purpose
          </span>

          <h2 id="tcasw-education-title">
            Education that
            <br />
            <span>shapes tomorrow.</span>
          </h2>

          <p>
            Guided by knowledge, discipline, and empowerment, we prepare young
            women to learn with purpose and contribute meaningfully to society.
          </p>
        </div>

        {/* Education cards */}
        <div className="tcasw-education-cards">
          {/* Left content card */}
          <article className="tcasw-education-card tcasw-education-copy-card">
            <div className="tcasw-education-card-top" />

            <div className="tcasw-education-copy-content">
              <h3>Learn with purpose. Lead with confidence.</h3>

              <p>
                Across multiple disciplines, we bring together academic
                knowledge, practical learning, and an environment that
                encourages students to grow with confidence.
              </p>
            </div>

            <span
              className="tcasw-education-card-watermark"
              aria-hidden="true"
            >
              TGI
            </span>
          </article>

          {/* Right image card */}
          <article className="tcasw-education-card tcasw-education-image-card">
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
            />

            <div className="tcasw-education-image-shade" />

            <div className="tcasw-education-image-caption">
              <span className="tcasw-education-image-tag">
                A legacy of learning
              </span>

              <h3>Over 30 years of excellence in education.</h3>

              <p>
                Building knowledge, character, and opportunity for generations.
              </p>
            </div>

            <span
              className="tcasw-education-image-arrow"
              aria-hidden="true"
            >
              <ArrowUpRight size={23} weight="bold" />
            </span>
          </article>
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
    