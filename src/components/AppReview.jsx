import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import PostCard from "./PostCard";
import { postsApp } from "../constants/index";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export default function AppReview() {
  const titleRef = useRef();

  useGSAP(() => {
    if (!titleRef.current) return;

    const split = new SplitText(titleRef.current, {
      type: "chars",
      charsClass: "char",
    });

    gsap.set(titleRef.current, { perspective: 900 });

    gsap.from(split.chars, {
      scrollTrigger: {
        trigger: titleRef.current,
        start: "top 80%",
        toggleActions: "play none none reverse",
      },
      opacity: 0,
      y: 80,
      rotateX: -180,
      transformOrigin: "100% 50%,ease",
      ease: "back.out(1.7)",
      stagger: 0.025,
      scale: 4,
      autoAlpha: 0,
      duration: 0.8,
    });

    return () => split.revert();
  }, []);

  return (
    <div className="bg-gray-300 h-full w-full">
      <div className="px-4 pt-6 md:px-8 md:pt-14">
        <p className="font-roboto text-xs uppercase tracking-[0.2em] text-black/50">
          <span className="text-[#FC2207]">//</span> Selected work
        </p>
        <h2 className="mt-3 font-roboto text-4xl font-bold uppercase tracking-tight text-black md:text-6xl">
          Web apps<span className="text-[#FC2207]">.</span>
        </h2>
      </div>
      <div className="grid gap-3 p-2 grid-cols-2 xl:auto-rows-fr lg:grid-cols-4 max-w-9xl mx-auto py-4 md:gap-5 md:py-10">
        {/* FEATURED CARD */}
        <article className="group relative col-span-2 flex flex-col overflow-hidden bg-black p-5 text-white shadow-lg transition duration-500 hover:shadow-2xl min-h-64 lg:row-span-2">
          <div className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-[#FC2207] transition-all duration-500 group-hover:w-full" />
          <div className="flex items-start justify-between gap-4 font-roboto text-[0.6rem] uppercase tracking-[0.18em] text-white/50 md:text-xs">
            <span>01 / Latest feature</span>
            <span className="text-lg leading-none text-[#FC2207] transition-transform duration-300 group-hover:translate-x-1">
              {" "}
              <img
                src="/icons/link.svg"
                alt="link"
                className="w-4 h-4 md:w-5 md:h-5"
              />
            </span>
          </div>

          <div className="relative z-10 mt-6 max-w-[62%] md:mt-8">
            <h2
              ref={titleRef}
              className="font-roboto text-2xl font-bold uppercase leading-[0.82] tracking-[-0.05em] md:text-5xl"
            >
              APPSEC SCANNER
            </h2>
            <p className="mt-4 hidden text-xs leading-relaxed text-white/70 md:block md:text-sm">
              Security workspace for authorized local and GitHub projects,
              integrating SAST, secret scanning, config checks, dependency
              audits, and AI-assisted reporting.
            </p>
          </div>

          <div className="pointer-events-none absolute bottom-0 right-0 h-[78%] w-[72%] overflow-hidden bg-black/10">
            <img
              src="/pictures/scanner.webp"
              alt=""
              className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-linear-to-l from-transparent to-black/85" />
          </div>

          <div className="relative z-10 mt-auto flex items-end justify-between gap-4 border-t border-white/15 pt-4">
            <div className="flex gap-2 md:hidden">
              {[
                ["react.svg", "React"],
                ["typescripts.svg", "Typescript"],
                ["express.svg", "Express"],
                ["python.svg", "Python"],
                ["sql.svg", "SQL"],
                ["ollama.svg", "Ollama"],
                ["tailwind.svg", "Tailwind"],
              ].map(([icon, label]) => (
                <img
                  key={icon}
                  src={`/icons/${icon}`}
                  alt={label}
                  className="h-4 w-4 grayscale transition duration-300 group-hover:grayscale-0 group-focus-within:grayscale-0"
                />
              ))}
            </div>
            <div className="hidden flex-wrap gap-x-3 gap-y-1 font-roboto text-[0.6rem] uppercase tracking-[0.14em] text-white/55 md:flex md:text-xs">
              <span>React</span>
              <span>Typescript</span>
              <span>Express</span>
              <span>Python</span>
              <span>SQL</span>
              <span>OLLAMA</span>
              <span>Tailwind</span>
            </div>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/Krejzy23/security-ai-agent"
              className="border-b border-[#FC2207] pb-1 font-roboto text-[0.6rem] uppercase tracking-[0.16em] transition hover:text-[#FC2207] md:text-xs"
            >
              View Project →
            </a>
          </div>
        </article>

        {/* Malé karty */}
        {postsApp.map((post) => (
          <div key={post.id} className="relative">
            <div className="pointer-events-none absolute -top-1 -left-1 h-5 w-5 border-l border-t border-black" />
            <div className="pointer-events-none absolute -top-1 -right-1 h-5 w-5 border-r border-t border-[#FC2207]" />
            <div className="pointer-events-none absolute -bottom-1 -left-1 h-5 w-5 border-l border-b border-[#FC2207]" />
            <div className="pointer-events-none absolute -bottom-1 -right-1 h-5 w-5 border-r border-b border-black" />

            <PostCard
              title={post.title}
              image={post.image}
              tags={post.tags}
              slug={post.slug}
              index={post.id - 1}
              mobileIcons={post.tags
                .map(
                  (tag) =>
                    ({
                      React: "react.svg",
                      Tailwind: "tailwind.svg",
                      Typescript: "typescripts.svg",
                      Javascript: "javascript.svg",
                      GSAP: "gsap.svg",
                      RestAPIs: "api.svg",
                      Firebase: "firebase.svg",
                      Next: "next.svg",
                      Clerk: "clerk.svg",
                      MongoDB: "mongodb.svg",
                      Express: "express.svg",
                      SQL: "sql.svg",
                      Python: "python.svg",
                      Motion: "motion.svg",
                      Gemini: "gemini.svg",
                      Liveblocks: "liveblocks.svg"
                    })[tag],
                )
                .filter(Boolean)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
