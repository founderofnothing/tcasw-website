
import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import "./ourcampus.css";

import culturalEvent from "../../assets/artsandscience.webp";
import campusVideoOne from "../../assets/20143610-uhd_3840_2160_24fps.mp4";
import campusVideoTwo from "../../assets/8852424-hd_1920_1080_30fps.mp4";

gsap.registerPlugin(ScrollTrigger);

const Ourcampus = () => {
  const sectionRef = useRef(null);
  const gridRef = useRef(null);
  const stageRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const grid = gridRef.current;
    const stage = stageRef.current;

    if (!section || !grid || !stage) return;

    const context = gsap.context(() => {
      const mm = gsap.matchMedia();

      const playVideo = (video) => {
        if (!video) return;

        video.muted = true;
        video.defaultMuted = true;
        video.loop = true;
        video.autoplay = true;
        video.playsInline = true;

        const promise = video.play();
        promise?.catch?.(() => {});
      };

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const originals = Array.from(
          grid.querySelectorAll(".ourcampus_bento_card")
        );

        if (!originals.length) return;

        const originalVideos = originals.flatMap((card) =>
          Array.from(card.querySelectorAll("video"))
        );

        originalVideos.forEach(playVideo);

        // Create fullscreen copies of the original cards.
        const items = originals.map((original, index) => {
          const clone = original.cloneNode(true);

          clone.classList.add("ourcampus_stage_card");
          clone.dataset.stageIndex = String(index);
          clone.setAttribute("aria-hidden", "true");

          const video = clone.querySelector("video");
          const content = clone.querySelector(".ourcampus_card_content");
          const heading = content?.querySelector("h3");
          const textChunks = content
            ? Array.from(content.querySelectorAll(".ourcampus_text_chunk"))
            : [];
          const media = clone.querySelector(".ourcampus_card_video, img");
          const watermark = clone.querySelector(".ourcampus_card_decoration");

          if (video) {
            video.muted = true;
            video.defaultMuted = true;
            video.loop = true;
            video.autoplay = true;
            video.playsInline = true;
            video.preload = "auto";
            video.load();
          }

          stage.appendChild(clone);

          return {
            original,
            clone,
            video,
            content,
            heading,
            textChunks,
            media,
            watermark,
            rect: null,
          };
        });

        items.forEach((item) => {
          if (item.video) playVideo(item.video);
        });

        const measureCards = () => {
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

            if (item.content) {
              gsap.set(item.content, {
                y: 0,
                autoAlpha: 0,
              });
            }

            if (item.heading) {
              gsap.set(item.heading, {
                y: 22,
                autoAlpha: 0,
              });
            }

            if (item.textChunks.length) {
              gsap.set(item.textChunks, {
                y: 18,
                autoAlpha: 0,
              });
            }

            if (item.media) {
              gsap.set(item.media, {
                y: 0,
                scale: 1.08,
                force3D: true,
              });
            }

            if (item.watermark) {
              gsap.set(item.watermark, {
                x: 0,
                y: 0,
                rotation: 0,
                force3D: true,
              });
            }
          });
        };

        gsap.set(stage, {
          autoAlpha: 1,
          backgroundColor: "rgba(5, 20, 24, 0)",
          backdropFilter: "blur(0px)",
          WebkitBackdropFilter: "blur(0px)",
        });

        measureCards();

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${window.innerHeight * 25}`,
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            scrub: true,

            onEnter: () => {
              measureCards();
              originalVideos.forEach(playVideo);

              items.forEach((item) => {
                if (item.video) playVideo(item.video);
              });
            },

            onEnterBack: () => {
              measureCards();
              originalVideos.forEach(playVideo);

              items.forEach((item) => {
                if (item.video) playVideo(item.video);
              });
            },

            onRefresh: measureCards,
          },
        });

        // Section entrance.
        timeline.fromTo(
          grid,
          {
            y: 35,
            autoAlpha: 0,
          },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power2.out",
          }
        );

        const addCardSequence = (item, index) => {
          const {
            original,
            clone,
            content,
            heading,
            textChunks,
            media,
            watermark,
          } = item;

          const radius = getComputedStyle(original).borderRadius;

          // Prepare fullscreen card.
          timeline.set(clone, {
            autoAlpha: 1,
            zIndex: 100 + index,
          });

          timeline.set(
            original,
            {
              autoAlpha: 0,
            },
            "<"
          );

          timeline.set(
            stage,
            {
              backgroundColor: "rgba(5, 20, 24, 0)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",
            },
            "<"
          );

          if (content) {
            timeline.set(
              content,
              {
                y: 0,
                autoAlpha: 0,
              },
              "<"
            );
          }

          if (heading) {
            timeline.set(
              heading,
              {
                y: 22,
                autoAlpha: 0,
              },
              "<"
            );
          }

          if (textChunks.length) {
            timeline.set(
              textChunks,
              {
                y: 18,
                autoAlpha: 0,
              },
              "<"
            );
          }

          if (media) {
            timeline.set(
              media,
              {
                y: 0,
                scale: 1.08,
              },
              "<"
            );
          }

          if (watermark) {
            timeline.set(
              watermark,
              {
                x: 0,
                y: 0,
                rotation: 0,
              },
              "<"
            );
          }

          // PHASE 1 — Zoom in and blur the background.
          timeline.to(clone, {
            left: 0,
            top: 0,
            width: () => window.innerWidth,
            height: () => window.innerHeight,
            borderRadius: 0,
            duration: 1.2,
            ease: "power3.inOut",
          });

          timeline.to(
            stage,
            {
              backgroundColor: "rgba(5, 20, 24, 0.28)",
              backdropFilter: "blur(12px)",
              WebkitBackdropFilter: "blur(12px)",
              duration: 1.2,
              ease: "power2.inOut",
            },
            "<"
          );

          // PHASE 2 — Reveal the heading and readable text chunks one by one.
          if (content) {
            timeline.set(content, { autoAlpha: 1 });

            if (heading) {
              timeline.to(heading, {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                ease: "power2.out",
              });
            }

            if (textChunks.length) {
              textChunks.forEach((chunk, chunkIndex) => {
                timeline.to(
                  chunk,
                  {
                    y: 0,
                    autoAlpha: 1,
                    duration: 0.62,
                    ease: "power2.out",
                  },
                  chunkIndex === 0 ? ">+=0.12" : ">+=0.2"
                );
              });
            }

            // Keep the complete copy on screen briefly, then let it travel
            // upward with the existing scroll-controlled fullscreen sequence.
            timeline.to(content, {
              y: () => {
                const textHeight = content.getBoundingClientRect().height;
                return -(window.innerHeight + textHeight + 120);
              },
              duration: 2.4,
              ease: "none",
            });

            // Media parallax.
            if (media) {
              timeline.to(
                media,
                {
                  y: 24,
                  duration: 1.2,
                  ease: "none",
                },
                "<"
              );

              timeline.to(
                media,
                {
                  y: -18,
                  duration: 1.2,
                  ease: "none",
                },
                "<1.2"
              );
            }

            // Watermark parallax.
            if (watermark) {
              timeline.to(
                watermark,
                {
                  x: 65,
                  y: -55,
                  rotation: -5,
                  duration: 1.2,
                  ease: "none",
                },
                "<"
              );

              timeline.to(
                watermark,
                {
                  x: -35,
                  y: 25,
                  rotation: 3,
                  duration: 1.2,
                  ease: "none",
                },
                "<1.2"
              );
            }
          } else {
            timeline.to({}, { duration: 2.65 });
          }

          // PHASE 3 — Hide text before zooming out.
          if (content) {
            timeline.to(content, {
              autoAlpha: 0,
              duration: 0.2,
              ease: "none",
            });
          }

          // PHASE 4 — Zoom out and remove background blur.
          if (media) {
            timeline.to(
              media,
              {
                y: 0,
                scale: 1,
                duration: 1.2,
                ease: "power2.inOut",
              },
              "<"
            );
          }

          if (watermark) {
            timeline.to(
              watermark,
              {
                x: 0,
                y: 0,
                rotation: 0,
                duration: 1.2,
                ease: "power2.inOut",
              },
              "<"
            );
          }

          timeline.to(
            clone,
            {
              left: () => item.rect?.left ?? 0,
              top: () => item.rect?.top ?? 0,
              width: () => item.rect?.width ?? 0,
              height: () => item.rect?.height ?? 0,
              borderRadius: radius,
              duration: 1.2,
              ease: "power3.inOut",
            },
            "<"
          );

          timeline.to(
            stage,
            {
              backgroundColor: "rgba(5, 20, 24, 0)",
              backdropFilter: "blur(0px)",
              WebkitBackdropFilter: "blur(0px)",
              duration: 1.2,
              ease: "power2.inOut",
            },
            "<"
          );

          // Restore original Bento card.
          timeline.set(clone, {
            autoAlpha: 0,
          });

          timeline.set(
            original,
            {
              autoAlpha: 1,
            },
            "<"
          );
        };

        items.forEach(addCardSequence);

        // Section exit.
        timeline.to(grid, {
          y: -20,
          autoAlpha: 0.85,
          duration: 0.45,
          ease: "power2.inOut",
        });

        const refreshFrame = requestAnimationFrame(() => {
          measureCards();
          ScrollTrigger.refresh();
        });

        return () => {
          cancelAnimationFrame(refreshFrame);

          items.forEach((item) => {
            item.video?.pause();
            item.clone.remove();
          });

          originalVideos.forEach((video) => video.pause());
        };
      });

      // Reduced-motion fallback.
      mm.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set(stage, {
          autoAlpha: 0,
          clearProps: "all",
        });

        stage.innerHTML = "";

        gsap.set(grid, {
          clearProps: "all",
        });

        grid.querySelectorAll("video").forEach(playVideo);
      });

      return () => mm.revert();
    }, section);

    return () => {
      context.revert();
      ScrollTrigger.refresh();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="ourcampus_container"
      aria-label="Life at Thiravium"
    >
      <div className="ourcampus_layout_container">
        <div className="ourcampus_section_header">
          <div className="ourcampus_section_heading_group">
            <span className="ourcampus_eyebrow">
              LIFE AT THIRAVIUM
            </span>

            <h2 className="ourcampus_section_title">
              More than a campus.
              <span> A place to grow.</span>
            </h2>
          </div>

          <p className="ourcampus_section_description">
            Discover a learning environment designed to encourage knowledge,
            discipline, personal development and new opportunities.
          </p>
        </div>

        <div
          ref={gridRef}
          className="ourcampus_bento_grid"
        >
          {/* 01 — EXPERIENCES */}
          <article
            className="
              ourcampus_bento_card
              ourcampus_experience_card
              ourcampus_card_experiences
            "
          >
         

            <div className="ourcampus_card_content">
              <h3>Experiences that inspire.</h3>
              <p>
                <span className="ourcampus_text_chunk">College life is shaped by more than what we learn in a classroom.</span>
                <span className="ourcampus_text_chunk">From celebrations and cultural programmes to student-led activities, every experience helps students discover talents, build confidence and develop friendships.</span>
                <span className="ourcampus_text_chunk">Students are encouraged to participate, express themselves and make every moment meaningful.</span>
              </p>
            </div>

            <span className="ourcampus_card_decoration">T</span>
          </article>

          {/* 02 — VIDEO */}
          <article
            className="
              ourcampus_bento_card
              ourcampus_video_two
            "
          >
            <video
              className="ourcampus_card_video"
              src={campusVideoTwo}
              muted
              autoPlay
              playsInline
              loop
              preload="auto"
            />

            <div className="ourcampus_media_overlay" />

            {/* <span className="ourcampus_card_number">
              02 / BEYOND CLASSROOMS
            </span> */}

            <div className="ourcampus_card_content">
              <h3>Memories that stay.</h3>
              <p>
                <span className="ourcampus_text_chunk">Every day brings new opportunities to connect, explore and create lasting memories.</span>
                <span className="ourcampus_text_chunk">Shared activities, meaningful conversations and moments of achievement help students build friendships and experiences.</span>
                <span className="ourcampus_text_chunk">These moments remain long after the college journey and make campus life memorable.</span>
              </p>
            </div>
          </article>

          {/* 03 — TALL VIDEO */}
          <article
            className="
              ourcampus_bento_card
              ourcampus_video_one
            "
          >
            <video
              className="ourcampus_card_video"
              src={campusVideoOne}
              muted
              autoPlay
              playsInline
              loop
              preload="auto"
            />

            <div className="ourcampus_media_overlay" />
{/* 
            <span className="ourcampus_card_number">
              03 / THIRAVIUM
            </span> */}

            <div className="ourcampus_card_content">
              <h3>
                A foundation for
                <br />
                a brighter future.
              </h3>
              <p>
                <span className="ourcampus_text_chunk">At Thiravium, education is a journey of discovery, development and ambition.</span>
                <span className="ourcampus_text_chunk">Students are encouraged to strengthen their knowledge, explore their interests and prepare for the opportunities ahead.</span>
                <span className="ourcampus_text_chunk">With learning, encouragement and guidance, they can build a future shaped by their own aspirations.</span>
              </p>
            </div>
          </article>

          {/* 04 — IMAGE */}
          <article
            className="
              ourcampus_bento_card
              ourcampus_image_card
            "
          >
            <img
              src={culturalEvent}
              alt="Cultural experiences at Thiravium"
              loading="lazy"
            />

            <div className="ourcampus_image_overlay" />

          

            <div className="ourcampus_card_content">
              <h3>Celebrate every moment.</h3>
              <p>
                <span className="ourcampus_text_chunk">Creativity and expression are important parts of student development.</span>
                <span className="ourcampus_text_chunk">Cultural events and celebrations bring people together, encourage students to showcase their abilities and create a sense of community.</span>
                <span className="ourcampus_text_chunk">Every performance and shared celebration is an opportunity to discover something new and appreciate the talents around us.</span>
              </p>
            </div>
          </article>

          {/* 05 — ACADEMIC EXCELLENCE */}
          <article
            className="
              ourcampus_bento_card
              ourcampus_academic_card
              ourcampus_card_academic
            "
          >
       

            <div className="ourcampus_card_content">
              <h3>Academic excellence.</h3>
              <p>
                <span className="ourcampus_text_chunk">Strong foundations create confident futures.</span>
                <span className="ourcampus_text_chunk">Through structured learning, practical understanding and continuous academic development, students learn to think independently and approach challenges with confidence.</span>
                <span className="ourcampus_text_chunk">Our focus is to help every learner recognise their potential and work towards meaningful academic and professional goals.</span>
              </p>
            </div>

            <span className="ourcampus_card_decoration">A</span>
          </article>
        </div>
      </div>

      {/* FULLSCREEN ANIMATION STAGE */}
      <div
        ref={stageRef}
        className="ourcampus_fullscreen_stage"
        aria-hidden="true"
      />
    </section>
  );
};

export default Ourcampus;
