
import React, { useLayoutEffect, useRef, useId, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import commerceVideo from "../../assets/commerce.mp4";
import "./commerce.css";

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    id: "01",
    name: "B.Com CA",
    fullName: "B.Com Computer Applications",
    description:
      "Combines commerce fundamentals with computer applications, helping students develop skills in accounting, business operations and digital technologies.",
  },
  {
    id: "02",
    name: "B.Com",
    fullName: "Bachelor of Commerce",
    description:
      "Builds a strong foundation in accounting, finance, taxation and business management for careers across commerce and financial sectors.",
  },
  {
    id: "03",
    name: "M.Com",
    fullName: "Master of Commerce",
    description:
      "Develops advanced knowledge in commerce, financial management, accounting and business research for higher professional opportunities.",
  },
  {
    id: "04",
    name: "B.Com PA",
    fullName: "B.Com Professional Accounting",
    description:
      "Focuses on accounting practices, financial reporting, taxation and professional accounting skills for finance-related careers.",
  },
];

const Commerce = () => {
  const sectionRef = useRef(null);
  const overlayRef = useRef(null);
  const textRef = useRef(null);
  const themeFillRef = useRef(null);
  const videoTintRef = useRef(null);

  const departmentInfoRef = useRef(null);
  const departmentEyebrowRef = useRef(null);
  const departmentTitleRef = useRef(null);
  const departmentDescriptionRef = useRef(null);
  const coursePanelRef = useRef(null);

  const [selectedCourse, setSelectedCourse] = useState(null);

  const maskId = `commerce-mask-${useId().replace(/:/g, "")}`;

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const overlay = overlayRef.current;
    const text = textRef.current;
    const themeFill = themeFillRef.current;
    const videoTint = videoTintRef.current;

    const departmentInfo = departmentInfoRef.current;
    const eyebrow = departmentEyebrowRef.current;
    const title = departmentTitleRef.current;
    const description = departmentDescriptionRef.current;
    const coursePanel = coursePanelRef.current;

    if (
      !section ||
      !overlay ||
      !text ||
      !themeFill ||
      !videoTint ||
      !departmentInfo ||
      !eyebrow ||
      !title ||
      !description ||
      !coursePanel
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const createAnimation = (endDistance, isMobile = false) => {
        gsap.set(departmentInfo, {
          autoAlpha: 0,
          left: "50%",
          top: "46%",
          xPercent: -50,
          yPercent: -50,
          width: isMobile ? "86%" : "76%",
          y: 30,
          alignItems: "center",
          textAlign: "center",
        });

        gsap.set([eyebrow, title, description], {
          autoAlpha: 0,
          y: 25,
        });

        gsap.set(coursePanel, {
          autoAlpha: 0,
          x: isMobile ? 0 : 45,
          yPercent: isMobile ? 0 : -50,
        });

        gsap.set(videoTint, {
          autoAlpha: 0,
        });

        // Responsive COMMERCE word.
        gsap.set(text, {
          attr: {
            "font-size": isMobile ? 220 : 190,
            textLength: isMobile ? 1280 : 720,
          },
          scale: 1,
          transformOrigin: "50% 50%",
        });

        // Colour starts with zero height.
        // It expands downwards only in the outside-letter area.
        gsap.set(themeFill, {
          attr: {
            y: 0,
            height: 0,
          },
        });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: endDistance,
            scrub: isMobile ? 0.55 : 1.2,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // =====================================
        // COMMERCE TEXT ZOOM
        // =====================================

        timeline.to(
          text,
          {
            scale: isMobile ? 1.12 : 1.55,
            transformOrigin: "50% 50%",
            ease: "none",
            duration: 0.7,
          },
          0
        );

        // =====================================
        // THEME COLOUR FILLS WHITE OUTSIDE AREA
        // =====================================

        timeline.to(
          themeFill,
          {
            attr: {
              height: 900,
            },
            ease: "power2.inOut",
            duration: 0.55,
          },
          0.48
        );

        // Once the surrounding area is filled,
        // fade the reveal overlay away.
        timeline.to(
          overlay,
          {
            autoAlpha: 0,
            ease: "power2.inOut",
            duration: 0.3,
          },
          0.98
        );

        // =====================================
        // DEPARTMENT INTRODUCTION
        // =====================================

        timeline.to(
          departmentInfo,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: "power3.out",
          },
          1.05
        );

        timeline.to(
          eyebrow,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.25,
            ease: "power3.out",
          },
          1.1
        );

        timeline.to(
          title,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: "power3.out",
          },
          1.2
        );

        timeline.to(
          description,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.35,
            ease: "power3.out",
          },
          1.4
        );

        // =====================================
        // MOVE INTRODUCTION TO LEFT
        // =====================================

        timeline.addLabel("moveIntro", isMobile ? 1.8 : 1.95);

        timeline.to(
          departmentInfo,
          {
            // On mobile, move the department introduction to the top
            // before the programme panel is revealed below it.
            left: isMobile ? "5%" : "7%",
            top: isMobile ? "4%" : "46%",
            xPercent: 0,
            yPercent: isMobile ? 0 : -50,
            width: isMobile ? "90%" : "38%",
            alignItems: "flex-start",
            textAlign: "left",
            duration: isMobile ? 0.8 : 0.65,
            ease: "power2.inOut",
          },
          "moveIntro"
        );

        timeline.set(
          description,
          {
            marginLeft: 0,
            marginRight: 0,
          },
          "moveIntro"
        );

        timeline.to(
          title,
          {
            fontSize: isMobile
              ? "clamp(25px, 6.8vw, 35px)"
              : "clamp(30px, 3.5vw, 50px)",
            letterSpacing: "-0.065em",
            duration: 0.65,
            ease: "power2.inOut",
          },
          "moveIntro"
        );

        timeline.to(
          description,
          {
            fontSize: isMobile ? "10px" : "13px",
            lineHeight: isMobile ? 1.65 : 1.9,
            marginTop: isMobile ? "10px" : "22px",
            duration: isMobile ? 0.8 : 0.65,
            ease: "power2.inOut",
          },
          "moveIntro"
        );

        // =====================================
        // SUBTLE VIDEO TINT
        // =====================================

        timeline.to(
          videoTint,
          {
            autoAlpha: 1,
            duration: 0.55,
            ease: "power2.out",
          },
          "moveIntro+=0.2"
        );

        // =====================================
        // PROGRAMME PANEL
        // =====================================

        timeline.to(
          coursePanel,
          {
            autoAlpha: 1,
            x: 0,
            duration: 0.55,
            ease: "power3.out",
          },
          isMobile ? "moveIntro+=0.9" : "moveIntro+=0.28"
        );

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      };

      mm.add("(min-width: 769px)", () => {
        return createAnimation("+=340%", false);
      });

      mm.add("(max-width: 768px)", () => {
        return createAnimation("+=420%", true);
      });
    }, section);

    return () => ctx.revert();
  }, []);

  const handleCourseClick = (courseId) => {
    setSelectedCourse((current) =>
      current === courseId ? null : courseId
    );
  };

  return (
    <main className="commerce-page">
      <section ref={sectionRef} className="commerce-hero">

        {/* VIDEO BACKGROUND */}
        <div className="commerce-video-background">
          <video
            className="commerce-background-video"
            autoPlay
            muted
            loop
            playsInline
            preload="auto"
          >
            <source src={commerceVideo} type="video/mp4" />
          </video>

          <div className="commerce-video-shade" />

          <div
            ref={videoTintRef}
            className="commerce-programme-video-tint"
          />
        </div>

        {/* COMMERCE REVEAL */}
        <svg
          ref={overlayRef}
          className="commerce-reveal-overlay"
          viewBox="0 0 1600 900"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <defs>
            <mask
              id={maskId}
              maskUnits="userSpaceOnUse"
              x="0"
              y="0"
              width="1600"
              height="900"
            >
              <rect
                x="0"
                y="0"
                width="1600"
                height="900"
                fill="white"
              />

              {/* Transparent COMMERCE letters */}
              <text
                ref={textRef}
                x="800"
                y="450"
                textAnchor="middle"
                dominantBaseline="middle"
                fill="black"
                fontFamily="Unbounded, sans-serif"
                fontWeight="700"
                fontSize="190"
                letterSpacing="-8"
                textLength="720"
                lengthAdjust="spacingAndGlyphs"
              >
                COMMERCE
              </text>
            </mask>
          </defs>

          {/* White outside background */}
          <rect
            x="0"
            y="0"
            width="1600"
            height="900"
            fill="#ffffff"
            mask={`url(#${maskId})`}
          />

          {/* Teal fills the outside white area from top to bottom.
              The text remains transparent because the same mask is used. */}
          <rect
            ref={themeFillRef}
            x="0"
            y="0"
            width="1600"
            height="0"
            fill="#114c5a"
            mask={`url(#${maskId})`}
          />
        </svg>

        {/* DEPARTMENT INTRODUCTION */}
        <div
          ref={departmentInfoRef}
          className="commerce-department-info"
        >
          <span
            ref={departmentEyebrowRef}
            className="commerce-section-label"
          >
            EXPLORE OUR DEPARTMENT
          </span>

          <h1
            ref={departmentTitleRef}
            className="commerce-department-title"
          >
            Department
            <br />
            of <span>Commerce.</span>
          </h1>

          <p
            ref={departmentDescriptionRef}
            className="commerce-department-description"
          >
            Discover the world of business, finance and entrepreneurship.
            Develop practical knowledge, professional skills and the
            confidence to lead in a changing business environment.
          </p>
        </div>

        {/* COURSE PANEL */}
        <div
          ref={coursePanelRef}
          className="commerce-course-panel"
        >
          <div className="commerce-course-header">
            <div>
              <span className="commerce-course-eyebrow">
                ACADEMIC PROGRAMMES
              </span>

              <h2>Our Courses</h2>
            </div>

            <span className="commerce-course-count">04</span>
          </div>

          <div className="commerce-course-list">
            {courses.map((course) => {
              const isActive = selectedCourse === course.id;

              return (
                <div
                  className={`commerce-course-card ${
                    isActive ? "active" : ""
                  }`}
                  key={course.id}
                >
                  <button
                    type="button"
                    className="commerce-course-item"
                    onClick={() => handleCourseClick(course.id)}
                    aria-expanded={isActive}
                    aria-controls={`commerce-course-detail-${course.id}`}
                  >
                    <span className="commerce-course-number">
                      {course.id}
                    </span>

                    <span className="commerce-course-name">
                      {course.name}
                    </span>

                    <span className="commerce-course-action">
                      {isActive ? "−" : "+"}
                    </span>
                  </button>

                  <div
                    id={`commerce-course-detail-${course.id}`}
                    className="commerce-course-description-wrap"
                    aria-hidden={!isActive}
                  >
                    <div className="commerce-course-description-inner">
                      <span className="commerce-detail-label">
                        {course.id} / COURSE OVERVIEW
                      </span>

                      <h3>{course.fullName}</h3>

                      <p>{course.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="commerce-course-footer">
            <span>LEARN · DEVELOP · ACHIEVE</span>
            <span>TCASW</span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Commerce;
