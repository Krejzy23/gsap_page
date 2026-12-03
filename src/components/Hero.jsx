import React, { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Link } from "react-router-dom";
import MagneticButton from "./MagneticButton";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

const Hero = () => {
  const wrapperRef = useRef();
  const headingRef = useRef();
  const revealRef = useRef();
  const subRef = useRef();
  const labelRef = useRef();
  const spotlightRef = useRef();

  useGSAP(
    () => {
      const wrapper = wrapperRef.current;
      const motion = gsap.matchMedia();
      let frame;
      let cleanup;

      motion.add("(prefers-reduced-motion: reduce)", () => {
        gsap.set([revealRef.current, subRef.current, labelRef.current, ".scroll-indicator"], { opacity: 1, clearProps: "transform,filter" });
      });

      motion.add("(prefers-reduced-motion: no-preference)", () => {
      frame = requestAnimationFrame(() => {
        const heading = headingRef.current;
        const reveal = revealRef.current;

        const split = SplitText.create(heading, {
          type: "chars",
          charsClass: "char",
        });

        const tl = gsap.timeline();

        // initial states
        gsap.set(heading, { y: "20vh" });
        gsap.set(reveal, { filter: "blur(12px)", opacity: 0 });
        gsap.set(labelRef.current, { autoAlpha: 0, y: 8 });

        // TEXT INTRO
        tl.to(split.chars, {
          scaleY: 6,
          transformOrigin: "bottom center",
          stagger: { each: 0.07, from: "random" },
          ease: "power2.in",
          duration: 0.8,
        })
          .to(split.chars, {
            scaleY: 1,
            stagger: { each: 0.04, from: "random" },
            ease: "back.out(2)",
            duration: 1.2,
          })
          .to(
            heading,
            {
              y: "-20vh",
              ease: "power3.out",
              duration: 1,
            },
            "<0.2"
          )

          // REVEAL BLOCK
          .fromTo(
            reveal,
            { y: "80vh" },
            {
              y: "-15vh",
              opacity: 1,
              filter: "blur(0px)",
              duration: 1,
              scale: 0.6,
              ease: "power3.out",
            },
            "-=0.8"
          )
          .fromTo(
            subRef.current,
            { y: 40, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.9,
              ease: "power2.out",
            },
            "-=0.3"
          )
          .to(reveal, {
            y: "-5vh",
            duration: 0.6,
            ease: "back.out(2)",
            scale: 1,
          });
        tl.fromTo(
          ".scroll-indicator",
          { opacity: 0, y: 0 },
          {
            opacity: 1,
            y: 10,
            duration: 1,
            ease: "power1.inOut",
          },
          "-=0.4"
        );
        tl.to(labelRef.current, { autoAlpha: 1, y: 0, duration: 0.6, ease: "power2.out" });
        tl.to(".scroll-indicator", { y: 0, duration: 1, repeat: -1, yoyo: true, ease: "power1.inOut" });

        // ----------------
        // SPOTLIGHT
        // ----------------
        const spotlight = spotlightRef.current;

        const spotlightMove = (e) => {
          const rect = wrapper.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          gsap.to(spotlight, {
            "--x": `${x}px`,
            "--y": `${y}px`,
            duration: 0.25,
            ease: "power2.out",
          });
        };

        wrapper.addEventListener("mousemove", spotlightMove);

        // CLEANUP
        cleanup = () => {
          wrapper.removeEventListener("mousemove", spotlightMove);
          tl.kill();
          split.revert();
        };
      });
      return () => {
        cancelAnimationFrame(frame);
        cleanup?.();
      };
      });

      return () => motion.revert();
    },
    { scope: wrapperRef }
  );

  return (
    <section
      ref={wrapperRef}
      className="flex flex-col w-full min-h-screen items-center justify-center bg-black overflow-hidden relative"
    >
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover opacity-60 motion-reduce:hidden"
        aria-hidden="true"
      >
        <source src="/video/bg-texture.mp4" type="video/mp4" />
      </video>

      <div className="absolute inset-0 bg-black/40" />
      <div ref={spotlightRef} className="pointer-events-none absolute inset-0" id="spotlight" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.25] mix-blend-overlay">
        <svg className="w-full h-full scale-[1.4]">
          <filter id="noiseFilter">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.4"
              numOctaves="4"
              stitchTiles="stitch"
            />
          </filter>
          <rect width="100%" height="100%" filter="url(#noiseFilter)" />
        </svg>
      </div>

      <div className="mt-24 w-full px-6 md:mt-32 md:px-10 relative z-30">
        <p ref={labelRef} className="mb-5 font-roboto text-[0.65rem] uppercase tracking-[0.28em] text-white/55 md:text-xs">
          <span className="ml-2 text-[#FC2207]">//</span> Creative developer
        </p>
        <h1
          ref={headingRef}
          className="text-[clamp(2rem,7.5vw,6rem)] font-bold font-roboto text-white/70 uppercase tracking-tight leading-[0.95] md:tracking-wider"
        >
          CO<span className="text-white/80">DE</span>{" "}
          <span className="text-white/90">IN</span>{" "}
          <span className="text-white/80">MOTI</span>ON
        </h1>

        <div ref={revealRef} className="flex">
          <div className="flex flex-col ml-4">
            <p
              ref={subRef}
              className="mt-6 max-w-xl text-sm md:text-lg lg:text-2xl font-roboto text-white/80 tracking-wide opacity-0"
            >
              Crafting immersive digital experiences
            </p>

            <MagneticButton className="mt-10">
              <Link to="/about" className="inline-block relative overflow-hidden font-semibold border-2 border-[#FC2207] px-4 py-2 md:px-8 md:py-3 text-[#FC2207] text-sm md:text-lg transition-colors duration-300 hover:bg-[#FC2207] hover:text-black">
                About Me
              </Link>
            </MagneticButton>
          </div>
        </div>

      </div>
      <div className="scroll-indicator absolute bottom-6 left-1/2 z-30 -translate-x-1/2 text-white/50 text-xs tracking-[0.3em] flex flex-col items-center">
        SCROLL
        <img src="/pictures/arrow.svg" alt="" />
      </div>
    </section>
  );
};

export default Hero;
