import React, { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "@phosphor-icons/react";

import culturalEvent from "../../assets/artsandscience.webp";
import academicEvent from "../../assets/collegeof_nursing.webp";
import sportsEvent from "../../assets/featurefive.webp";
import communityEvent from "../../assets/herosectioncarl.webp";
import workshopEvent from "../../assets/secatsimg2.jpg";

import "./CareerDevelopment.css";

gsap.registerPlugin(ScrollTrigger);

const careerCards = [
  {
    number: "01",
    title: "Skill Development",
    description:
      "Enhancing practical skills through training programs, workshops, and hands-on learning opportunities.",
    image: workshopEvent,
    imageAlt: "Students participating in practical skill development",
    theme: "skill",
    tag: "Learn by doing",
  },
  {
    number: "02",
    title: "Career & Placement",
    description:
      "Preparing students for successful careers through placement training, professional guidance, and industry exposure.",
    image: academicEvent,
    imageAlt: "Students preparing for academic and professional opportunities",
    theme: "career",
    tag: "Prepare for tomorrow",
  },
  {
    number: "03",
    title: "Entrepreneurship & Innovation",
    description:
      "Encouraging creativity, innovation, and entrepreneurial thinking to help students turn ideas into opportunities.",
    image: culturalEvent,
    imageAlt: "Students exploring ideas and new opportunities",
    theme: "innovation",
    tag: "Ideas into action",
  },
];

const finalImages = [
  { src: culturalEvent, alt: "Campus and student learning" },
  { src: academicEvent, alt: "Academic learning environment" },
  { src: sportsEvent, alt: "Student activities" },
  { src: communityEvent, alt: "Campus community" },
  { src: workshopEvent, alt: "Student workshop" },
];

const CareerDevelopment = () => {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const intro = section.querySelector(".career-intro");
      const mobileMode = window.matchMedia("(max-width: 700px)").matches;

      // Mobile: keep the introduction at the top and pin the section while
      // one full-width themed card replaces the previous card on each scroll.
      if (mobileMode) {
        const eyebrow = section.querySelector(".career-eyebrow");
        const title = section.querySelector(".career-main-title");
        const body = section.querySelector(".career-intro-body");
        const scenes = gsap.utils.toArray(
          section.querySelectorAll(".career-card-scene")
        );
        const finalLayout = section.querySelector(".career-final-layout");
        const finalCards = gsap.utils.toArray(
          section.querySelectorAll(".career-final-card")
        );
        const finalImages = gsap.utils.toArray(
          section.querySelectorAll(".career-loop-image")
        );

        gsap.set([eyebrow, title, body], {
          autoAlpha: 0,
          y: 20,
          scale: 0.97,
        });
        gsap.set(scenes, { autoAlpha: 0, y: 45 });
        gsap.set(finalLayout, { autoAlpha: 0, display: "none" });
        gsap.set(finalCards, { autoAlpha: 0, y: 18 });
        gsap.set(finalImages, { autoAlpha: 0 });
        if (finalImages[0]) gsap.set(finalImages[0], { autoAlpha: 1 });

        const mobileTimeline = gsap.timeline({
          defaults: { ease: "power3.out" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 4.5}`,
            pin: true,
            scrub: 0.3,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        mobileTimeline
          .to(eyebrow, {
            autoAlpha: 1,
            y: 0,
            duration: 0.18,
          })
          .to(
            title,
            {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              duration: 0.2,
              ease: "back.out(1.2)",
            },
            "-=0.12"
          )
          .to(
            body,
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.2,
            },
            "-=0.1"
          )
          .to({}, { duration: 0.08 });

        scenes.forEach((scene, index) => {
          const theme = scene.dataset.theme;
          const copy = scene.querySelector(".career-scene-copy");
          const image = scene.querySelector(".career-scene-image");
          const others = scenes.filter((item) => item !== scene);
          const label = `mobile-card-${index + 1}`;

          mobileTimeline.addLabel(label);
          mobileTimeline
            .to(
              section,
              {
                backgroundColor:
                  theme === "skill"
                    ? "#172426"
                    : theme === "career"
                      ? "#ffc801"
                      : "#e7eae5",
                color: theme === "skill" ? "#ffffff" : "#172426",
                duration: 0.24,
              },
              label
            )
            .to(
              eyebrow,
              {
                color: theme === "skill" ? "#ffc801" : "#114c5a",
                duration: 0.24,
              },
              label
            )
            .to(
              title.querySelector("span"),
              {
                color: theme === "skill" ? "#ffc801" : "#114c5a",
                duration: 0.24,
              },
              label
            )
            .to(
              body,
              {
                color: theme === "skill" ? "rgba(255,255,255,0.76)" : "#596563",
                duration: 0.24,
              },
              label
            )
            .to(
              others,
              {
                autoAlpha: 0,
                y: -24,
                duration: 0.18,
              },
              label
            )
            .fromTo(
              scene,
              { autoAlpha: 0, y: 48 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.34,
                ease: "power3.out",
              },
              `${label}+=0.03`
            )
            .fromTo(
              copy,
              { autoAlpha: 0, y: 18 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.28,
              },
              `${label}+=0.16`
            )
            .fromTo(
              image,
              { autoAlpha: 0, y: 24 },
              {
                autoAlpha: 1,
                y: 0,
                duration: 0.34,
              },
              `${label}+=0.3`
            )
            .to({}, { duration: 0.28 });
        });

        mobileTimeline.addLabel("mobile-final");
        mobileTimeline
          .to(
            scenes,
            {
              autoAlpha: 0,
              y: -20,
              duration: 0.25,
            },
            "mobile-final"
          )
          .to(
            section,
            {
              backgroundColor: "#f7f8f5",
              color: "#172426",
              duration: 0.3,
            },
            "mobile-final"
          )
          .set(finalLayout, { display: "flex" }, "mobile-final+=0.05")
          .to(
            finalLayout,
            {
              autoAlpha: 1,
              duration: 0.35,
            },
            "mobile-final+=0.08"
          )
          .to(
            finalCards,
            {
              autoAlpha: 1,
              y: 0,
              stagger: 0.08,
              duration: 0.25,
            },
            "mobile-final+=0.15"
          );

        const mobileLoop = gsap.timeline({ repeat: -1, paused: true });
        finalImages.forEach((image, index) => {
          const next = finalImages[(index + 1) % finalImages.length];
          mobileLoop
            .to({}, { duration: 0.9 })
            .to(image, { autoAlpha: 0, duration: 0.4 })
            .to(next, { autoAlpha: 1, duration: 0.4 }, "<");
        });

        ScrollTrigger.create({
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 4.5}`,
          onUpdate: (self) => {
            if (self.progress > 0.94) mobileLoop.play();
            else mobileLoop.pause();
          },
          onLeaveBack: () => mobileLoop.pause(),
        });

        return;
      }

      const eyebrow = section.querySelector(".career-eyebrow");
      const title = section.querySelector(".career-main-title");
      const body = section.querySelector(".career-intro-body");
      const sceneContent = section.querySelector(".career-scenes");
      const scenes = gsap.utils.toArray(
        section.querySelectorAll(".career-card-scene")
      );
      const finalLayout = section.querySelector(".career-final-layout");
      const finalImages = gsap.utils.toArray(
        section.querySelectorAll(".career-loop-image")
      );

      if (!intro || !sceneContent || !scenes.length || !finalLayout) return;

      // Scene 1: centered introduction, revealed with a soft pop.
      gsap.set([eyebrow, title, body], {
        autoAlpha: 0,
        y: 24,
        scale: 0.97,
      });
      gsap.set(intro, {
        left: "50%",
        top: "50%",
        width: "min(760px, 82vw)",
        xPercent: -50,
        yPercent: -50,
      });

      // Scene 2: move the introduction into the left column.
      gsap.set(sceneContent, { autoAlpha: 0, y: 24 });
      gsap.set(scenes, { autoAlpha: 0, y: 55 });
      gsap.set(finalLayout, { autoAlpha: 0 });
      gsap.set(finalImages, { autoAlpha: 0 });
      if (finalImages[0]) gsap.set(finalImages[0], { autoAlpha: 1 });

      const snapPoints = [];

      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${window.innerHeight * 4.8}`,
          scrub: 0.35,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          snap: {
            snapTo: (progress) =>
              snapPoints.length ? gsap.utils.snap(snapPoints, progress) : progress,
            duration: { min: 0.12, max: 0.28 },
            delay: 0.015,
            ease: "power2.out",
            inertia: false,
          },
        },
      });

      timeline
        // SCENE 1 — centered title and paragraph reveal.
        .to(eyebrow, {
          autoAlpha: 1,
          y: 0,
          scale: 1,
          duration: 0.18,
        })
        .to(
          title,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.2,
            ease: "back.out(1.2)",
          },
          "-=0.12"
        )
        .to(
          body,
          {
            autoAlpha: 1,
            y: 0,
            scale: 1,
            duration: 0.22,
          },
          "-=0.1"
        )

        // SCENE 2 — intro becomes a compact left column.
        .to({}, { duration: 0.14 })
        .to(
          intro,
          {
            left: "6%",
            top: "50%",
            width: "34%",
            xPercent: 0,
            yPercent: -50,
            duration: 0.62,
            ease: "power2.inOut",
          },
          "moveIntro"
        )
        .to(
          section.querySelector(".career-intro-content"),
          {
            alignItems: "flex-start",
            duration: 0.48,
            ease: "power2.inOut",
          },
          "moveIntro"
        )
        .to(
          intro,
          {
            textAlign: "left",
          },
          "moveIntro"
        )
        .to(
          title,
          {
            fontSize: "clamp(25px, 3vw, 43px)",
            textAlign: "left",
            duration: 0.62,
            ease: "power2.inOut",
          },
          "moveIntro"
        )
        .to(
          body,
          {
            fontSize: "clamp(11px, 0.95vw, 14px)",
            marginLeft: 0,
            marginRight: 0,
            duration: 0.62,
          },
          "moveIntro"
        )
        .to(
          sceneContent,
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.4,
          },
          "moveIntro+=0.28"
        );

      // SCENE 2 continues: one full-screen colour chapter per card.
      scenes.forEach((scene, index) => {
        const otherScenes = scenes.filter((item) => item !== scene);
        const sceneTheme = scene.dataset.theme;
        const chapterLabel = `card-${index + 1}`;

        timeline.addLabel(chapterLabel);

        timeline
          .to(
            section,
            {
              backgroundColor:
                sceneTheme === "skill"
                  ? "#172426"
                  : sceneTheme === "career"
                    ? "#ffc801"
                    : "#f0f3ef",
              color: sceneTheme === "skill" ? "#ffffff" : "#172426",
              duration: 0.3,
              ease: "power2.inOut",
            },
            chapterLabel
          )
          .to(
            eyebrow,
            {
              color: sceneTheme === "skill" ? "#ffc801" : "#114c5a",
              duration: 0.3,
            },
            chapterLabel
          )
          .to(
            title.querySelector("span"),
            {
              color: sceneTheme === "skill" ? "#ffc801" : "#114c5a",
              duration: 0.3,
            },
            chapterLabel
          )
          .to(
            body,
            {
              color: sceneTheme === "skill" ? "rgba(255,255,255,0.72)" : "#707b7c",
              duration: 0.3,
            },
            chapterLabel
          )
          .to(
            otherScenes,
            {
              autoAlpha: 0,
              y: -18,
              duration: 0.2,
            },
            chapterLabel
          )
          .fromTo(
            scene,
            {
              autoAlpha: 0,
              y: 55,
            },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.4,
              ease: "power3.out",
            },
            `${chapterLabel}+=0.04`
          )
          .to({}, { duration: 0.42 });
      });

      // SCENE 3 — three-column overview and continuously looping media.
      timeline.addLabel("final-scene");
      timeline
        .to(
          scenes,
          {
            autoAlpha: 0,
            y: -20,
            duration: 0.35,
          },
          "final-scene"
        )
        .to(
          section,
          {
            backgroundColor: "#f7f8f5",
            color: "#172426",
            duration: 0.4,
          },
          "final-scene"
        )
        .to(
          intro,
          {
            left: "5%",
            width: "27%",
            duration: 0.48,
            ease: "power2.inOut",
          },
          "final-scene"
        )
        .to(
          title,
          {
            fontSize: "clamp(23px, 2.5vw, 36px)",
            duration: 0.48,
          },
          "final-scene"
        )
        .to(
          body,
          {
            fontSize: "clamp(10px, 0.85vw, 12px)",
            duration: 0.48,
          },
          "final-scene"
        )
        .to(
          finalLayout,
          {
            autoAlpha: 1,
            duration: 0.5,
          },
          "final-scene+=0.18"
        );

      // Snap only to the three card chapters and the completed final layout.
      const chapterTimes = Object.entries(timeline.labels)
        .filter(([label]) => label.startsWith("card-") || label === "final-scene")
        .map(([, time]) => time / timeline.duration());
      snapPoints.push(...chapterTimes);

      // Final media loop. The final composition remains visible while it runs.
      const loop = gsap.timeline({ repeat: -1, paused: true });
      finalImages.forEach((image, index) => {
        const next = finalImages[(index + 1) % finalImages.length];
        loop
          .to({}, { duration: 1.25 })
          .to(image, { autoAlpha: 0, duration: 0.55 })
          .to(next, { autoAlpha: 1, duration: 0.55 }, "<");
      });

      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: () => `+=${window.innerHeight * 4.8}`,
        onUpdate: (self) => {
          if (self.progress > 0.94) loop.play();
          else loop.pause();
        },
        onLeaveBack: () => loop.pause(),
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section className="career-development" ref={sectionRef}>
      <div className="career-intro">
        <div className="career-intro-content">
          <span className="career-eyebrow">SKILL &amp; CAREER DEVELOPMENT</span>
          <h2 className="career-main-title">
            Building Future-Ready <span>Students</span>
          </h2>
          <p className="career-intro-body">
            Helping students build practical skills, discover career
            opportunities, and develop the confidence to turn their ambitions
            into meaningful achievements.
          </p>
        </div>
      </div>

      {/* Scene 2: the active card occupies the right side while the intro stays left. */}
      <div className="career-scenes">
        {careerCards.map((card) => (
          <article
            className={`career-card-scene career-theme-${card.theme}`}
            data-theme={card.theme}
            key={card.number}
          >
            <div className="career-scene-copy">
              <span className="career-scene-number">{card.number} / 03</span>
              <span className="career-scene-tag">{card.tag}</span>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
              <span className="career-scene-line" />
            </div>

            <div className="career-scene-image">
              <img src={card.image} alt={card.imageAlt} />
            </div>
          </article>
        ))}
      </div>

      {/* Scene 3: compact list and looping media. */}
      <div className="career-final-layout">
        <div className="career-final-cards">
          <span className="career-final-label">OUR FOCUS AREAS</span>
          {careerCards.map((card) => (
            <div
              className={`career-final-card career-final-card-${card.theme}`}
              key={card.number}
            >
              <span>{card.number}</span>
              <strong>{card.title}</strong>
              <ArrowUpRight size={18} weight="bold" />
            </div>
          ))}
        </div>

        <div className="career-final-gallery">
          {finalImages.map((image, index) => (
            <div className="career-loop-image" key={image.src}>
              <img src={image.src} alt={image.alt} />
              <span className="career-gallery-count">
                {String(index + 1).padStart(2, "0")} / 05
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CareerDevelopment;
