
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Megaphone,
} from "@phosphor-icons/react";

import culturalEvent from "../../assets/artsandscience.webp";
import academicEvent from "../../assets/collegeof_nursing.webp";
import sportsEvent from "../../assets/featurefive.webp";
import communityEvent from "../../assets/herosectioncarl.webp";
import workshopEvent from "../../assets/secatsimg2.jpg";

import "./Events.css";

// =========================================
// NOTICE BOARD DATA
// =========================================

const announcements = [
  {
    category: "EXAMINATION",
    title: "Examination Timetable 2026 Released",
  },
  {
    category: "ACADEMIC",
    title: "New Academic Calendar Is Now Available",
  },
  {
    category: "STUDENT NOTICE",
    title: "Collect Your Academic Calendar From Your Class In-charge",
  },
  {
    category: "GENERAL",
    title: "Stay Updated With The Latest College Announcements",
  },
];

// =========================================
// EVENT DATA
// =========================================

const eventData = [
  {
    id: 1,
    category: "CULTURAL",
    title: "Annual Cultural Celebration",
    description:
      "A celebration of creativity, talent and togetherness through unforgettable performances.",
    image: culturalEvent,
    slug: "annual-cultural-celebration",
  },
  {
    id: 2,
    category: "ACADEMIC",
    title: "Academic Excellence",
    description:
      "Recognising academic achievements and celebrating the dedication of our students.",
    image: academicEvent,
    slug: "academic-excellence",
  },
  {
    id: 3,
    category: "SPORTS",
    title: "Annual Sports Meet",
    description:
      "An exciting day of sportsmanship, teamwork and healthy competition.",
    image: sportsEvent,
    slug: "annual-sports-meet",
  },
  {
    id: 4,
    category: "COMMUNITY",
    title: "Community Outreach",
    description:
      "Our students come together to create a positive impact in the community.",
    image: communityEvent,
    slug: "community-outreach",
  },
  {
    id: 5,
    category: "WORKSHOP",
    title: "Student Development Workshop",
    description:
      "Building confidence, professional skills and opportunities for the future.",
    image: workshopEvent,
    slug: "student-development-workshop",
  },
];

const Events = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [slideStep, setSlideStep] = useState(0);
  const [isNoticeVisible, setIsNoticeVisible] = useState(false);
  const [areCardsVisible, setAreCardsVisible] = useState(false);

  const noticeRef = useRef(null);
  const carouselRef = useRef(null);
  const trackRef = useRef(null);

  const totalEvents = eventData.length;
  const infiniteEvents = [...eventData, ...eventData];

  // =========================================
  // INDEPENDENT SCROLL ACTIVATION
  // Notice board activates immediately on entry.
  // Event cards activate separately and more slowly.
  // Both replay when scrolling away and back.
  // =========================================

  useEffect(() => {
    const notice = noticeRef.current;
    if (!notice) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsNoticeVisible(entry.isIntersecting),
      { root: null, threshold: 0, rootMargin: "0px" }
    );

    observer.observe(notice);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setAreCardsVisible(entry.isIntersecting),
      {
        root: null,
        threshold: 0.15,
        rootMargin: "0px 0px -5% 0px",
      }
    );

    observer.observe(carousel);
    return () => observer.disconnect();
  }, []);

  // =========================================
  // MEASURE CARD WIDTH + GAP
  // =========================================

  useEffect(() => {
    const updateSlideStep = () => {
      if (!trackRef.current) return;

      const firstSlide = trackRef.current.querySelector(
        ".tcasw-events-slide"
      );

      if (!firstSlide) return;

      const slideWidth = firstSlide.getBoundingClientRect().width;
      const styles = window.getComputedStyle(trackRef.current);
      const gap = parseFloat(styles.columnGap) || 0;

      setSlideStep(slideWidth + gap);
    };

    updateSlideStep();

    const observer = new ResizeObserver(updateSlideStep);

    if (carouselRef.current) {
      observer.observe(carouselRef.current);
    }

    window.addEventListener("resize", updateSlideStep);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateSlideStep);
    };
  }, []);

  // =========================================
  // AUTO SLIDE
  // =========================================

  useEffect(() => {
    if (isPaused || !slideStep) return;

    const interval = setInterval(() => {
      setIsTransitioning(true);
      setActiveIndex((current) => current + 1);
    }, 3500);

    return () => clearInterval(interval);
  }, [isPaused, slideStep]);

  // =========================================
  // INFINITE LOOP RESET
  // =========================================

  const handleTransitionEnd = (event) => {
    if (
      event.target !== trackRef.current ||
      event.propertyName !== "transform"
    ) {
      return;
    }

    if (activeIndex >= totalEvents) {
      setIsTransitioning(false);
      setActiveIndex(0);
    }
  };

  useEffect(() => {
    if (!isTransitioning && activeIndex === 0) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });

      return () => cancelAnimationFrame(frame);
    }
  }, [isTransitioning, activeIndex]);

  // =========================================
  // NAVIGATION
  // =========================================

  const handleNext = () => {
    setIsTransitioning(true);
    setActiveIndex((current) => current + 1);
  };

  const handlePrevious = () => {
    if (activeIndex > 0) {
      setIsTransitioning(true);
      setActiveIndex((current) => current - 1);
      return;
    }

    setIsTransitioning(false);
    setActiveIndex(totalEvents);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setIsTransitioning(true);
        setActiveIndex(totalEvents - 1);
      });
    });
  };

  return (
    <div
      className={`tcasw-events-section ${
        isNoticeVisible ? "notice-visible" : ""
      } ${areCardsVisible ? "cards-visible" : ""}`}
    >
      {/* =====================================
          NOTICE BOARD
      ===================================== */}

      <section
        ref={noticeRef}
        className="tcasw-notice"
        aria-label="College announcements"
      >
        <div className="tcasw-notice-label">
          <span className="tcasw-notice-icon">
            <Megaphone size={19} weight="fill" />
          </span>

          <div className="tcasw-notice-label-text">
            <span>TCASW</span>
            <strong>NOTICE BOARD</strong>
          </div>

          <span className="tcasw-notice-live">
            <span></span>
            UPDATES
          </span>
        </div>

        <div className="tcasw-notice-track-wrapper">
          <div className="tcasw-notice-track">
            {[0, 1].map((group) => (
              <div
                className="tcasw-notice-group"
                key={group}
                aria-hidden={group === 1 ? "true" : undefined}
              >
                {announcements.map((item, index) => (
                  <div
                    className="tcasw-notice-item"
                    key={`${group}-${index}`}
                  >
                    <span className="tcasw-notice-category">
                      {item.category}
                    </span>

                    <span className="tcasw-notice-item-title">
                      {item.title}
                    </span>

                    <span className="tcasw-notice-separator">
                      <span></span>
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <Link to="/notices" className="tcasw-notice-view">
          <span>ALL NOTICES</span>
          <ArrowUpRight size={17} />
        </Link>
      </section>

      {/* =====================================
          EVENT CAROUSEL
      ===================================== */}

      <section className="tcasw-events">

        {/* HEADER */}

        <div className="tcasw-events-header">
          <div className="tcasw-events-heading">
            <span className="tcasw-events-eyebrow">
              LIFE AT TCASW
            </span>

            <h2>
              Moments That
              <span> Matter.</span>
            </h2>

            <p>
              Discover the events, achievements and experiences
              that bring our college community together.
            </p>
          </div>

          <div className="tcasw-events-controls">
            <button
              type="button"
              className="tcasw-events-arrow tcasw-events-arrow-light"
              onClick={handlePrevious}
              aria-label="Previous event"
            >
              <ArrowLeft size={20} />
            </button>

            <button
              type="button"
              className="tcasw-events-arrow tcasw-events-arrow-dark"
              onClick={handleNext}
              aria-label="Next event"
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        {/* =====================================
            INFINITE SLIDING CAROUSEL
        ===================================== */}

        <div
          className="tcasw-events-carousel"
          ref={carouselRef}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setIsPaused(false);
            }
          }}
        >
          <div
            ref={trackRef}
            className={`tcasw-events-track ${
              isTransitioning ? "is-transitioning" : ""
            }`}
            style={{
              transform: `translate3d(-${
                activeIndex * slideStep
              }px, 0, 0)`,
            }}
            onTransitionEnd={handleTransitionEnd}
          >
            {infiniteEvents.map((event, index) => (
              <div
                className="tcasw-events-slide"
                key={`${event.id}-${index}`}
                style={{
                  "--card-delay": `${(index % totalEvents) * 180}ms`,
                }}
              >
                <Link
                  to={`/events/${event.slug}`}
                  className="tcasw-event-card"
                  aria-label={`View ${event.title}`}
                  tabIndex={index >= totalEvents ? -1 : 0}
                >
                  <img
                    src={event.image}
                    alt={event.title}
                    className="tcasw-event-image"
                    loading="lazy"
                  />

                  <div className="tcasw-event-overlay" />

                  <div className="tcasw-event-card-content">
                    <div className="tcasw-event-card-bottom">
                      <span className="tcasw-event-category">
                        {event.category}
                      </span>

                      <h3>{event.title}</h3>

                      <p>{event.description}</p>

                      <div className="tcasw-event-card-action">
                        <span>VIEW MORE</span>

                        <span className="tcasw-event-action-icon">
                          <ArrowUpRight size={17} />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* FOOTER */}

        {/* <div className="tcasw-events-footer">
          <span className="tcasw-events-counter">
            <strong>
              {String((activeIndex % totalEvents) + 1).padStart(2, "0")}
            </strong>
            <span>/</span>
            {String(totalEvents).padStart(2, "0")}
          </span>

          <Link to="/events" className="tcasw-events-all">
            EXPLORE ALL EVENTS
            <ArrowUpRight size={17} />
          </Link>
        </div> */}

      </section>
    </div>
  );
};

export default Events;
