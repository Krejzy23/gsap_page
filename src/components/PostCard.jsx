import { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { gsap } from "gsap";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

gsap.registerPlugin(ScrambleTextPlugin);

export default function PostCard({ title, image, tags, slug, index, mobileIcons }) {
  const cardRef = useRef(null);
  const titleRef = useRef(null);

  useEffect(() => {
    const card = cardRef.current;
    const el = titleRef.current;
    if (!card || !el) return;

    const original = title;

    const enter = () => {
      gsap.killTweensOf(el);
      gsap.to(el, {
        duration: 0.8,
        scrambleText: {
          text: original,
          chars: "upperCase",
          revealDelay: 0.2,
          speed: 0.4,
        },
        ease: "power2.out",
      });
    };

    const leave = () => {
      gsap.killTweensOf(el);
      gsap.to(el, {
        duration: 0.4,
        scrambleText: {
          text: original,
          chars: "!<>-_\\/[]{}—=+*^?#________",
          speed: 1.2,
        },
      });
    };

    card.addEventListener("mouseenter", enter);
    card.addEventListener("mouseleave", leave);

    return () => {
      card.removeEventListener("mouseenter", enter);
      card.removeEventListener("mouseleave", leave);
    };
  }, [title]);

  return (
    <Link
      to={`/projects/${slug}`}
      ref={cardRef}
      className="group relative flex h-full min-h-36 flex-col overflow-hidden bg-gray-200 p-3 text-black shadow-lg transition duration-500 hover:bg-black hover:text-white hover:shadow-2xl md:min-h-60"
    >
      <div className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-[#FC2207] transition-all duration-500 group-hover:w-full" />
      <div className="flex items-start justify-between gap-3">
        <span className="font-roboto text-[0.6rem] uppercase tracking-[0.18em] text-black/45 transition-colors duration-300 group-hover:text-white/40">
          0{index + 1} / Project
        </span>
        <span className="font-roboto text-lg leading-none text-[#FC2207] transition-transform duration-300 group-hover:translate-x-1">
          <img
            src="/icons/link.svg"
            alt="link"
            className="w-3 h-3 md:w-4 md:h-4"
          />
        </span>
      </div>

      {mobileIcons && <div className="mt-2 flex gap-2 md:hidden">{mobileIcons.map((icon) => <img key={icon} src={`/icons/${icon}`} alt={icon.replace(".svg", "")} className="h-4 w-4 grayscale transition duration-300 group-hover:grayscale-0 group-focus-visible:grayscale-0" />)}</div>}
      <div className={`mt-2 flex flex-wrap gap-x-3 gap-y-1 font-roboto text-[0.6rem] uppercase tracking-[0.12em] text-black/50 transition-colors duration-300 group-hover:text-white/45 md:mt-5 ${mobileIcons ? "hidden md:flex" : ""}`}>
        {tags?.map((tag, i) => (
          <span key={i}>{tag}</span>
        ))}
      </div>

      <div className="mt-2 md:mt-4">
        <h2
          ref={titleRef}
          className="max-w-52 font-roboto text-lg font-bold uppercase leading-[0.9] tracking-[-0.04em] md:text-2xl"
        >
          {title}
        </h2>
      </div>

      <div className="mt-auto flex items-end justify-between gap-3 pt-2 md:pt-5">
        <span className="border-b border-[#FC2207] pb-1 font-roboto text-[0.55rem] md:text-[0.6rem] uppercase tracking-[0.1em]">
          View project
        </span>
        <div className="h-14 w-16 shrink-0 overflow-hidden bg-black/10 md:h-28 md:w-32">
          <img
            src={image}
            className="h-full w-full object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
            alt=""
          />
        </div>
      </div>
    </Link>
  );
}
