import { useRef } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const Statement = () => {
  const sectionRef = useRef();
  const bgRef = useRef();
  const overlayRef = useRef();
  const axisRef = useRef();
  const glowRef = useRef();
  const line1 = useRef();
  const line2 = useRef();
  const line3 = useRef();
  const signatureRef = useRef();

  useGSAP(
    () => {
      gsap.set(bgRef.current, { backgroundColor: "#e7e5e4" });
      gsap.set(axisRef.current, { scaleX: 0, transformOrigin: "left center" });
      gsap.set(glowRef.current, { autoAlpha: 0, scale: 0.75 });

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "+=150%",
          scrub: true,
          pin: true,
          anticipatePin: 1,
        },
      });

      timeline
        .to(bgRef.current, { backgroundColor: "#d6d3d1", duration: 0.4 })
        .to(bgRef.current, { backgroundColor: "#1a1a1a", duration: 0.55 })
        .to(bgRef.current, { backgroundColor: "#000000", duration: 0.55 })
        .to(sectionRef.current, { color: "#f5f5f5", duration: 0.7 }, 0.7)
        .to(axisRef.current, { scaleX: 1, duration: 0.75, ease: "power2.inOut" }, 0.18)
        .to(line1.current, { xPercent: -8, y: "-13vh", duration: 1.1 }, 0)
        .to(line2.current, { xPercent: 7, y: "2vh", duration: 1.1 }, 0.1)
        .to(line3.current, { xPercent: -4, y: "15vh", duration: 1.1 }, 0.18)
        .to(signatureRef.current, { autoAlpha: 0.95, duration: 0.5 }, 1.1)
        .to(glowRef.current, { autoAlpha: 1, scale: 1, duration: 0.65, ease: "power2.out" }, 1.15)
        .to(overlayRef.current, { filter: "blur(5px)", duration: 0.55 }, 0.45)
        .to(overlayRef.current, { filter: "blur(0px)", duration: 0.45 }, 1.1);
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="relative z-10 flex min-h-screen w-full items-center overflow-hidden bg-black px-6 text-[#111] md:px-12 lg:px-24">
      <div ref={bgRef} className="absolute inset-0 z-0 will-change-[background-color]" />
      <div ref={glowRef} className="pointer-events-none absolute left-1/2 top-1/2 z-[1] h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#FC2207]/25 blur-[150px] will-change-[opacity,transform]" />
      <div ref={overlayRef} className="pointer-events-none absolute inset-0 z-[2] opacity-25 mix-blend-overlay will-change-[filter]">
        <svg className="h-full w-full scale-[1.4]" aria-hidden="true">
          <filter id="statement-noise-filter">
            <feTurbulence type="fractalNoise" baseFrequency="0.4" numOctaves="4" />
          </filter>
          <rect width="100%" height="100%" filter="url(#statement-noise-filter)" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl">
        <div className="flex items-center justify-between border-b border-current/20  font-roboto text-[0.65rem] uppercase tracking-[0.25em] text-current/55 mt-5 md:text-xs">
          <span>// 01 — Manifest</span>
          <span>Scroll to decode</span>
        </div>

        <div className="relative py-28 md:py-24">
          <div ref={axisRef} className="absolute left-0 top-1/2 h-px w-full bg-[#FC2207]" />
          <div className="relative uppercase leading-[0.8]">
            <p ref={line1} className="font-playfair text-[clamp(2.2rem,7vw,7rem)] tracking-[-0.055em] px-12 text-current/70">
              Design is not
            </p>
            <p ref={line2} className="ml-[8%] mt-3 font-roboto text-[clamp(2.8rem,10vw,10rem)] font-semibold tracking-[-0.08em] text-current">
              decoration.
            </p>
            <p ref={line3} className="ml-[3%] mt-5 font-playfair text-[clamp(2.4rem,8.4vw,8.5rem)] tracking-[-0.06em] md:pb-8 text-current/80">
              It is communication.
            </p>
          </div>
        </div>

        <div ref={signatureRef} className="flex items-center justify-between border-t border-current/20 pt-20 font-roboto text-[0.65rem] uppercase tracking-[0.23em] text-current/55 opacity-0 md:text-xs">
          <span>Everything is intentional.</span>
          <span className="text-[#FC2207]">AK / Portfolio</span>
        </div>
      </div>
    </section>
  );
};

export default Statement;
