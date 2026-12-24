
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "@phosphor-icons/react";

import heroVideo from "../../assets/herocoverbg.mp4";
import "./herosection.css";

/* =========================================
   HERO BACKGROUND VIDEO
========================================= */

const Herosection = () => {
  return (
    <section
      className="tcasw-hero"
      aria-label="College introduction"
    >
      <video
        className="tcasw-hero-video"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      >
        <source src={heroVideo} type="video/mp4" />
      </video>

      <div className="tcasw-hero-overlay" />
    </section>
  );
};

/* =========================================
   HERO CONTENT
   Shows on click or scroll
   Then moves upward and fades out
========================================= */

export const HeroContent = () => {
  const [scrollY, setScrollY] = useState(0);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    let animationFrame = null;

    const handleScroll = () => {
      // Reveal content when the user starts scrolling.
      setShowContent(true);

      if (animationFrame !== null) return;

      animationFrame = window.requestAnimationFrame(() => {
        setScrollY(window.scrollY);
        animationFrame = null;
      });
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);

      if (animationFrame !== null) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  /* =====================================
     SCROLL ANIMATION SETTINGS
  ===================================== */

  const progress = Math.min(
    Math.max(scrollY / 320, 0),
    1
  );

  const translateY = progress * -260;
  const opacity = 1 - progress;

  const contentVisible = showContent && progress < 1;

  return (
    <div
      className="tcasw-hero-content-layer"
      onClick={() => setShowContent(true)}
    >
      <div
        className="tcasw-hero-container"
        style={{
          transform: `translate3d(0, ${translateY}px, 0)`,
          opacity: showContent ? opacity : 0,
          visibility: contentVisible ? "visible" : "hidden",
        }}
      >
        <div className="tcasw-hero-content">

          <p className="tcasw-hero-description">
            Empowering young women through knowledge, creativity
            and excellence. Begin your journey towards a brighter
            future with us.
          </p>

          <Link
            to="#"
            className="tcasw-hero-cta"
            tabIndex={contentVisible ? 0 : -1}
            onClick={(event) => event.stopPropagation()}
          >
            <span>Enquiry</span>

            <ArrowUpRight
              size={20}
              weight="regular"
            />
          </Link>

        </div>
      </div>
    </div>
  );
};

export default Herosection;
