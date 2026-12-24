import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowDown,
  ArrowRight,
  CaretLeft,
  CaretRight,
  ArrowsOut,
} from "@phosphor-icons/react";

import culturalEvent from "../../assets/artsandscience.webp";
import academicEvent from "../../assets/collegeof_nursing.webp";
import sportsEvent from "../../assets/featurefive.webp";
import communityEvent from "../../assets/herosectioncarl.webp";
import workshopEvent from "../../assets/secatsimg2.jpg";


import "./TCASWGallery.css";

gsap.registerPlugin(ScrollTrigger);

// Add the remaining photographs for each event to its images array.
const galleryEvents = [
  {
    id: "cultural-events",
    category: "Campus Celebrations",
    title: "Cultural Events",
    date: "A Celebration of Culture",
    description: "A vibrant celebration of traditions, creativity and the diverse cultural spirit of our college community.",
    cover: culturalEvent,
    images: [culturalEvent],
  },
  {
    id: "academic-events",
    category: "Learning & Achievement",
    title: "Academic Events",
    date: "Learning Beyond Classrooms",
    description: "Discover the academic experiences, achievements and learning opportunities that inspire our students to grow.",
    cover: academicEvent,
    images: [academicEvent],
  },
  {
    id: "sports-events",
    category: "Sports & Activities",
    title: "Sports Day",
    date: "The Spirit of Sportsmanship",
    description: "A celebration of teamwork, determination and the unforgettable energy of sports and campus activities.",
    cover: sportsEvent,
    images: [sportsEvent],
  },
  {
    id: "community-events",
    category: "Community & Campus",
    title: "Community Events",
    date: "Together We Make a Difference",
    description: "Moments that bring our students and community together through participation, connection and shared experiences.",
    cover: communityEvent,
    images: [communityEvent],
  },
  {
    id: "workshops",
    category: "Workshops & Seminars",
    title: "Workshops",
    date: "Ideas Into Action",
    description: "Explore hands-on learning, knowledge-sharing sessions and opportunities that prepare students for the world beyond college.",
    cover: workshopEvent,
    images: [workshopEvent],
  },
];

function EventGallery({ event, index, onNext }) {
  const sectionRef = useRef(null);
  const heroRef = useRef(null);
  const imageFrameRef = useRef(null);
  const imageRef = useRef(null);
  const tintRef = useRef(null);
  const contentRef = useRef(null);
  const galleryRef = useRef(null);
  const idleTimerRef = useRef(null);
  const [activeImage, setActiveImage] = useState(null);
  const [showNextHint, setShowNextHint] = useState(false);
  const [galleryReady, setGalleryReady] = useState(false);

  const clearIdleTimer = useCallback(() => {
    if (idleTimerRef.current) window.clearTimeout(idleTimerRef.current);
  }, []);

  const resetIdleTimer = useCallback(() => {
    clearIdleTimer();
    setShowNextHint(false);
    if (!galleryReady || activeImage) return;
    idleTimerRef.current = window.setTimeout(() => {
      setShowNextHint(true);
    }, 10000);
  }, [activeImage, clearIdleTimer, galleryReady]);

  useEffect(() => {
    if (galleryReady) resetIdleTimer();
    return clearIdleTimer;
  }, [galleryReady, resetIdleTimer, clearIdleTimer]);

  useEffect(() => {
    if (activeImage) {
      clearIdleTimer();
      setShowNextHint(false);
    } else if (galleryReady) {
      resetIdleTimer();
    }
    return clearIdleTimer;
  }, [activeImage, galleryReady, clearIdleTimer, resetIdleTimer]);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const hero = heroRef.current;
    const frame = imageFrameRef.current;
    const image = imageRef.current;
    const tint = tintRef.current;
    const content = contentRef.current;
    const gallery = galleryRef.current;
    if (!section || !hero || !frame || !image || !content || !gallery) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      const buildReveal = (isMobile) => {
        gsap.set(frame, {
          width: isMobile ? 190 : 270,
          height: isMobile ? 240 : 270,
          borderRadius: 10,
          scale: 1,
        });
        gsap.set(image, { scale: 1.16, transformOrigin: "center center" });
        gsap.set(tint, { opacity: 0 });
        gsap.set(content, { opacity: 0, y: isMobile ? 24 : 35 });
        gsap.set(gallery, { opacity: 0, y: 70 });

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: hero,
            start: "top top",
            end: isMobile ? "+=175%" : "+=190%",
            scrub: isMobile ? 0.65 : 0.9,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              if (self.progress > 0.88) setGalleryReady(true);
              else setGalleryReady(false);
            },
          },
        });

        timeline
          // Small image expands to fill the screen; the image itself eases out of its initial zoom.
          .to(frame, {
            width: "100vw",
            height: "100svh",
            borderRadius: 0,
            ease: "none",
            duration: 1,
          }, 0)
          .to(image, { scale: 1, ease: "none", duration: 0.8 }, 0)
          .to(tint, { opacity: 1, ease: "none", duration: 0.45 }, 0.28)
          .to(content, { opacity: 1, y: 0, ease: "none", duration: 0.45 }, 0.48)
          // The cover pulls back before the page continues into the complete photo area.
          .to(content, { opacity: 0, y: -24, ease: "none", duration: 0.2 }, 0.82)
          .to(tint, { opacity: 0, ease: "none", duration: 0.2 }, 0.82)
          .to(frame, {
            width: isMobile ? "min(72vw, 300px)" : "min(34vw, 430px)",
            height: isMobile ? "min(72vw, 300px)" : "min(34vw, 430px)",
            borderRadius: 12,
            ease: "power2.inOut",
            duration: 0.45,
          }, 0.84)
          .to(image, { scale: 1.08, ease: "none", duration: 0.45 }, 0.84)
          .to(gallery, { opacity: 1, y: 0, ease: "none", duration: 0.4 }, 0.88);

        return () => timeline.scrollTrigger?.kill();
      };

      mm.add("(min-width: 769px)", () => buildReveal(false));
      mm.add("(max-width: 768px)", () => buildReveal(true));

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  const handleGalleryActivity = () => resetIdleTimer();

  const handleGalleryPointerDown = (event) => {
    // Native touch gestures are preserved so visitors can pan in both directions.
    if (event.pointerType === "touch") return;
    const element = galleryRef.current;
    if (!element) return;
    element.dataset.dragging = "true";
    element.dataset.startX = String(event.clientX);
    element.dataset.startY = String(event.clientY);
    element.dataset.scrollLeft = String(element.scrollLeft);
    element.dataset.scrollTop = String(element.scrollTop);
    element.setPointerCapture?.(event.pointerId);
    element.classList.add("is-dragging");
    handleGalleryActivity();
  };

  const handleGalleryPointerMove = (event) => {
    const element = galleryRef.current;
    if (!element || element.dataset.dragging !== "true" || event.pointerType === "touch") return;
    const deltaX = event.clientX - Number(element.dataset.startX || 0);
    const deltaY = event.clientY - Number(element.dataset.startY || 0);
    element.scrollLeft = Number(element.dataset.scrollLeft || 0) - deltaX;
    element.scrollTop = Number(element.dataset.scrollTop || 0) - deltaY;
    if (Math.abs(deltaX) > 3 || Math.abs(deltaY) > 3) handleGalleryActivity();
  };

  const handleGalleryPointerUp = () => {
    const element = galleryRef.current;
    if (!element) return;
    element.dataset.dragging = "false";
    element.classList.remove("is-dragging");
  };

  const scrollGallery = (direction) => {
    const element = galleryRef.current;
    if (!element) return;
    const amountX = Math.max(260, element.clientWidth * 0.72);
    const amountY = Math.max(220, element.clientHeight * 0.72);
    element.scrollBy({
      left: direction === "left" ? -amountX : direction === "right" ? amountX : 0,
      top: direction === "up" ? -amountY : direction === "down" ? amountY : 0,
      behavior: "smooth",
    });
    handleGalleryActivity();
  };

  return (
    <section className="tcasw-gallery-event" id={event.id} ref={sectionRef}>
      <div className="tcasw-gallery-hero" ref={heroRef}>
        <div className="tcasw-gallery-hero-image" ref={imageFrameRef}>
          <img ref={imageRef} src={event.cover} alt={`${event.title} cover`} loading="eager" decoding="async" fetchPriority="high" draggable="false" />
        </div>
        <div className="tcasw-gallery-hero-tint" ref={tintRef} />
        <div className="tcasw-gallery-hero-content" ref={contentRef}>
          <span className="tcasw-gallery-eyebrow">{event.category}</span>
          <h2>{event.title}</h2>
          <p>{event.description}</p>
          <span className="tcasw-gallery-event-date">{event.date}</span>
        </div>
        <span className="tcasw-gallery-scroll-note"><ArrowDown size={17} /> Scroll to explore</span>
        <span className="tcasw-gallery-event-count">
          {String(index + 1).padStart(2, "0")} / {String(galleryEvents.length).padStart(2, "0")}
        </span>
      </div>

      <div className="tcasw-gallery-strip">
        <div className="tcasw-gallery-strip-heading">
          <div>
            <span className="tcasw-gallery-eyebrow">Moments to remember</span>
            <h3>{event.title} <span>Gallery</span></h3>
            <p>Swipe or drag in any direction to explore the photographs.</p>
          </div>
          <div className="tcasw-gallery-controls" aria-label="Gallery navigation">
            <button type="button" aria-label="Scroll left" onClick={() => scrollGallery("left")}><CaretLeft weight="bold" /></button>
            <button type="button" aria-label="Scroll right" onClick={() => scrollGallery("right")}><CaretRight weight="bold" /></button>
            <button type="button" aria-label="Scroll up" onClick={() => scrollGallery("up")}><ArrowDown className="tcasw-gallery-up-icon" weight="bold" /></button>
            <button type="button" aria-label="Scroll down" onClick={() => scrollGallery("down")}><ArrowDown weight="bold" /></button>
          </div>
        </div>

        <div
          className={`tcasw-gallery-board${showNextHint ? " is-guided" : ""}`}
          ref={galleryRef}
          onPointerDown={handleGalleryPointerDown}
          onPointerMove={handleGalleryPointerMove}
          onPointerUp={handleGalleryPointerUp}
          onPointerCancel={handleGalleryPointerUp}
          onScroll={handleGalleryActivity}
          onWheel={handleGalleryActivity}
          onTouchStart={handleGalleryActivity}
          onTouchMove={handleGalleryActivity}
          onMouseMove={handleGalleryActivity}
          onClick={handleGalleryActivity}
          aria-label={`${event.title} photographs. Scroll or swipe horizontally and vertically.`}
        >
          <div className="tcasw-gallery-board-grid">
            {event.images.map((src, imageIndex) => (
              <button
                className="tcasw-gallery-photo"
                type="button"
                key={`${event.id}-${imageIndex}`}
                onClick={() => setActiveImage(src)}
                aria-label={`View ${event.title} photograph ${imageIndex + 1}`}
              >
                <img src={src} alt={`${event.title} moment ${imageIndex + 1}`} loading="lazy" decoding="async" draggable="false" />
                <span>{String(imageIndex + 1).padStart(2, "0")}</span>
                <i><ArrowsOut size={19} weight="bold" /></i>
              </button>
            ))}
          </div>
        </div>

        <div className="tcasw-gallery-board-hint">
          <span><ArrowsOut size={15} /> Drag / swipe left, right, up or down</span>
          <span>{event.images.length} {event.images.length === 1 ? "photo" : "photos"}</span>
        </div>

        <div className="tcasw-gallery-strip-footer">
          <span>Explore the event</span>
          <button type="button" className="tcasw-gallery-next" onClick={onNext}>
            Next event <span><CaretRight weight="bold" /></span>
          </button>
        </div>
      </div>

      {showNextHint && !activeImage && (
        <div className="tcasw-gallery-idle-overlay" role="dialog" aria-modal="true" aria-label="Move to next event">
          <div className="tcasw-gallery-idle-card">
            <span className="tcasw-gallery-eyebrow">Keep exploring</span>
            <h3>Ready for the next story?</h3>
            <p>Move to the next event gallery and discover more moments from campus life.</p>
            <button type="button" onClick={onNext}>
              Click to move to next event <ArrowRight size={18} weight="bold" />
            </button>
            <button type="button" className="tcasw-gallery-stay" onClick={resetIdleTimer}>
              Continue viewing this gallery
            </button>
          </div>
        </div>
      )}

      {activeImage && (
        <div className="tcasw-gallery-lightbox" role="dialog" aria-modal="true" aria-label="Gallery image preview" onClick={() => setActiveImage(null)}>
          <button type="button" className="tcasw-gallery-lightbox-close" onClick={() => setActiveImage(null)} aria-label="Close image">×</button>
          <img src={activeImage} alt={`${event.title} enlarged`} onClick={(eventClick) => eventClick.stopPropagation()} />
        </div>
      )}
    </section>
  );
}

export default function TCASWGallery() {
  const goToEvent = (id) => {
    if (!id) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <main className="tcasw-gallery-page">
      <header className="tcasw-gallery-page-intro">
        <span className="tcasw-gallery-eyebrow">Life at TCASW</span>
        <h1>Every moment<br /><span>has a story.</span></h1>
        <p>A collection of the celebrations, achievements and experiences that make our campus special.</p>
      </header>

      {galleryEvents.map((event, index) => (
        <EventGallery
          key={event.id}
          event={event}
          index={index}
          onNext={() => goToEvent(galleryEvents[index + 1]?.id || galleryEvents[0].id)}
        />
      ))}
    </main>
  );
}
