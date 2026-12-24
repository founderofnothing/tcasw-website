import React, { useLayoutEffect, useRef, useState } from "react";
import { CaretDown, ArrowUpRight } from "@phosphor-icons/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./FeaturesOfCampus.css";

import culturalEvent from "../../assets/artsandscience.webp";
import academicEvent from "../../assets/collegeof_nursing.webp";
import sportsEvent from "../../assets/featurefive.webp";
import communityEvent from "../../assets/herosectioncarl.webp";
import workshopEvent from "../../assets/secatsimg2.jpg";

gsap.registerPlugin(ScrollTrigger);

const facilities = [
  {
    title: "Resource-Rich Library",
    desc: "A well-equipped library with academic books, journals, digital resources, and quiet study spaces for students.",
    img: culturalEvent,
  },
  {
    title: "Language Labs",
    desc: "Modern language laboratories designed to improve communication, listening, pronunciation, and language proficiency.",
    img: academicEvent,
  },
  {
    title: "Computer Labs",
    desc: "Advanced computer laboratories with high-speed internet and updated systems for practical learning.",
    img: sportsEvent,
  },
  {
    title: "Seminar & Conference Hall",
    desc: "Spacious halls for seminars, workshops, guest lectures, conferences, and academic discussions.",
    img: communityEvent,
  },
  {
    title: "Large Open Auditorium",
    desc: "A versatile auditorium for cultural events, meetings, celebrations, and student programmes.",
    img: workshopEvent,
  },
  {
    title: "Bus & Hostel Facilities",
    desc: "Safe transportation and comfortable hostel accommodation for students travelling from different locations.",
    img: communityEvent,
  },
  {
    title: "Mess Facility",
    desc: "Hygienic and nutritious meals served in a clean and comfortable dining environment, with an emphasis on balanced food and quality.",
    img: academicEvent,
  },
  {
    title: "Clean Drinking Water Facility",
    desc: "Purified drinking water systems available throughout the campus to support student health and wellbeing.",
    img: sportsEvent,
  },
];

const FeaturesOfCampus = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [displayedIndex, setDisplayedIndex] = useState(0);

  const sectionRef = useRef(null);
  const imageRef = useRef(null);
  const imageTimeline = useRef(null);
  const mobileAreaRef = useRef(null);
  const mobileGridRef = useRef(null);
  const mobileStageRef = useRef(null);
  const mobileTimelineRef = useRef(null);
  const mobileScrollTriggerRef = useRef(null);

  const activeFacility = facilities[displayedIndex];

  const updateDesktopImage = (index) => {
    if (index === displayedIndex) return;
    imageTimeline.current?.kill();

    if (!imageRef.current) {
      setDisplayedIndex(index);
      return;
    }

    imageTimeline.current = gsap.to(imageRef.current, {
      opacity: 0,
      x: -18,
      scale: 0.98,
      duration: 0.22,
      ease: "power2.in",
      overwrite: true,
      onComplete: () => setDisplayedIndex(index),
    });
  };

  const previewFacility = (index) => {
    if (window.innerWidth <= 900) return;
    updateDesktopImage(index);
  };

  const changeFacility = (index) => {
    if (window.innerWidth <= 900) {
      const trigger = mobileScrollTriggerRef.current;
      const timeline = mobileTimelineRef.current;
      const label = `facility-${index}`;

      if (!trigger || !timeline || timeline.labels[label] == null) return;

      const progress = timeline.labels[label] / timeline.duration();
      const targetY = trigger.start + (trigger.end - trigger.start) * progress;

      window.scrollTo({
        top: targetY,
        behavior: "smooth",
      });
      return;
    }

    setActiveIndex((current) => (current === index ? null : index));
    updateDesktopImage(index);
  };

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      gsap.from(".fc-overview-content > *", {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".fc-overview-column",
          start: "top 85%",
          once: true,
        },
      });

      if (window.innerWidth > 900) {
        gsap.from(".fc-main-image-card", {
          y: 25,
          opacity: 0,
          scale: 0.97,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: ".fc-image-column",
            start: "top 85%",
            once: true,
          },
        });
      }

      // Keep the complete facility list visible immediately on mobile.
      // The staggered entrance is retained only for the desktop accordion.
      if (window.innerWidth > 900) {
        gsap.from(".fc-facility-card", {
          y: 18,
          opacity: 0,
          duration: 0.55,
          stagger: 0.07,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".fc-facility-list",
            start: "top 85%",
            once: true,
          },
        });
      } else {
        gsap.set(".fc-facility-card", {
          autoAlpha: 1,
          y: 0,
          clearProps: "transform",
        });
      }
    }, section);

    return () => ctx.revert();
  }, []);

  // Mobile: use the actual facility text list as the animation source.
  // Each list row expands into a fullscreen image scene, then returns to that row.
  useLayoutEffect(() => {
    const area = mobileAreaRef.current;
    const list = mobileGridRef.current;
    const stage = mobileStageRef.current;
    if (!area || !list || !stage) return;

    const mm = gsap.matchMedia();

    mm.add("(max-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const originals = Array.from(list.querySelectorAll(".fc-facility-card"));
      if (!originals.length) return;

      const items = originals.map((original, index) => {
        const facility = facilities[index];
        const clone = document.createElement("div");
        clone.className = "fc-mobile-stage-card";
        clone.setAttribute("aria-hidden", "true");
        clone.innerHTML = `
          <img class="fc-mobile-stage-image" src="${facility.img}" alt="" />
          <span class="fc-mobile-stage-shade"></span>
          <span class="fc-mobile-stage-index">${String(index + 1).padStart(2, "0")} / ${String(facilities.length).padStart(2, "0")}</span>
          <div class="fc-mobile-stage-content">
            <span class="fc-mobile-stage-kicker">CAMPUS FACILITY</span>
            <h3>${facility.title}</h3>
            <p>${facility.desc}</p>
          </div>
        `;
        stage.appendChild(clone);
        return {
          original,
          clone,
          media: clone.querySelector(".fc-mobile-stage-image"),
          content: clone.querySelector(".fc-mobile-stage-content"),
          kicker: clone.querySelector(".fc-mobile-stage-kicker"),
          heading: clone.querySelector("h3"),
          description: clone.querySelector("p"),
          rect: null,
        };
      });

      const measureRows = () => {
        items.forEach((item) => {
          const rect = item.original.getBoundingClientRect();
          item.rect = {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
          };
          gsap.set(item.clone, {
            position: "absolute",
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            borderRadius: getComputedStyle(item.original).borderRadius,
            autoAlpha: 0,
          });
          gsap.set(item.media, { scale: 1.14, y: 0, force3D: true });
          gsap.set(item.content, { autoAlpha: 0, y: 0 });
          gsap.set([item.kicker, item.heading, item.description], {
            autoAlpha: 0,
            y: 24,
          });
        });
      };

      // Make every source row visible as soon as the mobile experience mounts.
      // Only the row currently being represented by its fullscreen clone is hidden.
      gsap.set(originals, {
        autoAlpha: 1,
        y: 0,
        clearProps: "transform",
      });

      // The stage stays present but visually transparent between card animations.
      gsap.set(stage, {
        autoAlpha: 1,
        backgroundColor: "rgba(5, 20, 24, 0)",
        backdropFilter: "blur(0px)",
        WebkitBackdropFilter: "blur(0px)",
      });

      measureRows();

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: area,
          start: "top top+=8",
          end: () => `+=${window.innerHeight * (facilities.length * 4.05 + 0.5)}`,
          pin: true,
          pinSpacing: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onEnter: measureRows,
          onEnterBack: measureRows,
          onRefresh: measureRows,
        },
      });

      timeline.fromTo(
        area,
        { autoAlpha: 0.82 },
        { autoAlpha: 1, duration: 0.35, ease: "power2.out" },
        0
      );

      items.forEach((item, index) => {
        const { original, clone, media, content, kicker, heading, description } = item;
        const radius = getComputedStyle(original).borderRadius;

        timeline.addLabel(`facility-${index}`);
        timeline.set(clone, { autoAlpha: 1, zIndex: 100 + index });
        timeline.set(original, { autoAlpha: 0 }, "<");
        timeline.set(content, { autoAlpha: 0, y: 0 }, "<");
        timeline.set([kicker, heading, description], { autoAlpha: 0, y: 24 }, "<");

        // Expand directly from the corresponding plain-text list row.
        timeline.to(clone, {
          left: 0,
          top: 0,
          width: () => window.innerWidth,
          height: () => window.innerHeight,
          borderRadius: 0,
          duration: 1.05,
          ease: "power3.inOut",
        });

        timeline.to(stage, {
          backgroundColor: "rgba(5, 20, 24, 0.28)",
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          duration: 1.05,
          ease: "power2.inOut",
        }, "<");

        timeline.to(media, {
          scale: 1,
          duration: 1.05,
          ease: "power2.inOut",
        }, "<");

        // Reveal text in sequence after the image reaches fullscreen.
        timeline.set(content, { autoAlpha: 1 });
        timeline.to(kicker, {
          y: 0, autoAlpha: 1, duration: 0.32, ease: "power2.out",
        });
        timeline.to(heading, {
          y: 0, autoAlpha: 1, duration: 0.5, ease: "power2.out",
        }, ">+=0.06");
        timeline.to(description, {
          y: 0, autoAlpha: 1, duration: 0.58, ease: "power2.out",
        }, ">+=0.1");

        // Keep the image in place while the copy moves upward.
        timeline.to(content, {
          y: () => -(window.innerHeight + content.getBoundingClientRect().height + 90),
          duration: 1.45,
          ease: "none",
        });
        timeline.to(media, {
          y: -20,
          duration: 1.45,
          ease: "none",
        }, "<");

        // Return the image card to the exact list row it came from.
        timeline.to(content, { autoAlpha: 0, duration: 0.16, ease: "none" });
        timeline.to(media, {
          scale: 1.14,
          y: 0,
          duration: 0.85,
          ease: "power2.inOut",
        }, "<");
        timeline.to(clone, {
          left: () => item.rect?.left ?? 0,
          top: () => item.rect?.top ?? 0,
          width: () => item.rect?.width ?? 0,
          height: () => item.rect?.height ?? 0,
          borderRadius: radius,
          duration: 1.05,
          ease: "power3.inOut",
        }, "<");
        timeline.to(stage, {
          backgroundColor: "rgba(5, 20, 24, 0)",
          backdropFilter: "blur(0px)",
          WebkitBackdropFilter: "blur(0px)",
          duration: 1.05,
          ease: "power2.inOut",
        }, "<");

        timeline.set(clone, { autoAlpha: 0 });
        timeline.set(original, { autoAlpha: 1 }, "<");
        timeline.addLabel(`facility-${index}-end`);
      });

      mobileTimelineRef.current = timeline;
      mobileScrollTriggerRef.current = timeline.scrollTrigger;

      const refreshFrame = requestAnimationFrame(() => {
        measureRows();
        ScrollTrigger.refresh();
      });

      return () => {
        cancelAnimationFrame(refreshFrame);
        items.forEach(({ clone }) => clone.remove());
        gsap.set(stage, {
          autoAlpha: 0,
          backgroundColor: "rgba(5, 20, 24, 0)",
          backdropFilter: "blur(0px)",
          WebkitBackdropFilter: "blur(0px)",
        });
        timeline.scrollTrigger?.kill();
        timeline.kill();
        mobileTimelineRef.current = null;
        mobileScrollTriggerRef.current = null;
      };
    });

    mm.add("(max-width: 900px) and (prefers-reduced-motion: reduce)", () => {
      gsap.set(stage, { autoAlpha: 0 });
      stage.innerHTML = "";
    });

    return () => {
      mm.revert();
      mobileTimelineRef.current = null;
      mobileScrollTriggerRef.current = null;
    };
  }, []);

  useLayoutEffect(() => {
    if (!imageRef.current || window.innerWidth <= 900) return;

    gsap.fromTo(
      imageRef.current,
      { opacity: 0, x: 18, scale: 1.02 },
      {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 0.55,
        ease: "power3.out",
        overwrite: true,
      }
    );
  }, [displayedIndex]);

  React.useEffect(() => {
    return () => {
      imageTimeline.current?.kill();
      if (imageRef.current) gsap.killTweensOf(imageRef.current);
    };
  }, []);

  return (
    <section className="fc-campus-section" ref={sectionRef}>
      <div className="fc-overview-column">
        <div className="fc-overview-content">
          {/* <div className="fc-eyebrow">
            <span className="fc-eyebrow-dot" />
            OVERVIEW
          </div> */}

          <h2 className="fc-main-heading">
            Facilities
            <br />
            Available On
            <br />
            <span>Campus</span>
          </h2>

          <div className="fc-heading-divider" />

          {/* <div className="fc-overview-highlights">
            <span>Learning</span>
            <span>Comfort</span>
            <span>Growth</span>
          </div> */}

          <p className="fc-overview-description">
            Our campus offers modern infrastructure, advanced learning
            resources, and essential amenities that create a safe and
            comfortable environment for students.
          </p>

          {/* <a href="/about" className="fc-overview-link">
            Explore Our Campus
            <span className="fc-overview-link-icon">
              <ArrowUpRight weight="regular" />
            </span>
          </a> */}
        </div>
      </div>

      {/* Desktop image preview remains unchanged. */}
      <div className="fc-image-column">
        <div className="fc-main-image-card">
          <img
            ref={imageRef}
            src={activeFacility.img}
            alt={activeFacility.title}
            className="fc-main-image"
          />
          <div className="fc-image-shade" />

          <div className="fc-image-top">
            {/* <span className="fc-image-label">THIRAVIUM CAMPUS</span> */}
            {/* <span className="fc-image-number">
              {String(displayedIndex + 1).padStart(2, "0")} / 08
            </span> */}
          </div>

          <div className="fc-image-caption">
            <span className="fc-caption-kicker">CAMPUS FACILITIES</span>
            <h3>{activeFacility.title}</h3>
            <p>{activeFacility.desc}</p>
          </div>
        </div>

        {/* <div className="fc-image-indicators">
          {facilities.map((facility, index) => (
            <button
              type="button"
              key={facility.title}
              className={displayedIndex === index ? "fc-indicator fc-indicator-active" : "fc-indicator"}
              onClick={() => changeFacility(index)}
              aria-label={`View ${facility.title}`}
            />
          ))}
        </div> */}
      </div>

      {/* Desktop facility accordion. */}
      <div className="fc-details-column" ref={mobileAreaRef}>
        <div className="fc-details-heading">
          <span className="fc-details-eyebrow">EXPLORE OUR FACILITIES</span>
          <p>Everything students need to learn, experience and grow.</p>
        </div>

        <div className="fc-facility-list" ref={mobileGridRef}>
          {facilities.map((facility, index) => {
            const isActive = activeIndex === index;
            return (
              <article
                className={`fc-facility-card ${isActive ? "fc-facility-card-active" : ""}`}
                key={facility.title}
                onMouseEnter={() => {
                  if (window.innerWidth > 900 && window.matchMedia("(hover: hover)").matches) {
                    previewFacility(index);
                  }
                }}
              >
                <button
                  type="button"
                  className="fc-facility-trigger"
                  onClick={() => changeFacility(index)}
                  aria-expanded={isActive}
                >
                  <span className="fc-facility-number">{String(index + 1).padStart(2, "0")}</span>
                  <span className="fc-facility-title">{facility.title}</span>
                  <span className="fc-facility-toggle">
                    <CaretDown weight="regular" className={isActive ? "fc-caret-active" : ""} />
                  </span>
                </button>

                <div className={`fc-facility-expand ${isActive ? "fc-facility-expand-open" : ""}`}>
                  <div className="fc-facility-expand-inner">
                    <p>{facility.desc}</p>
                    <div className="fc-facility-thumbnail">
                      <img src={facility.img} alt={facility.title} loading="lazy" />
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* <div className="fc-details-footer">
          <span>THIRAVIUM INSTITUTION</span>
          <span>LEARN · EXPERIENCE · GROW</span>
        </div> */}
      </div>

      <div className="fc-mobile-fullscreen-stage" ref={mobileStageRef} aria-hidden="true" />
    </section>
  );
};

export default FeaturesOfCampus;
