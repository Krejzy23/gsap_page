import { useState } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { items } from "../constants";

gsap.registerPlugin(useGSAP);

const Focus = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex];

  useGSAP(() => {
    const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    timeline
      .from(".focus-eyebrow, .focus-heading", { y: 24, autoAlpha: 0, duration: 0.7, stagger: 0.08 })
      .from(".focus-item", { x: -24, autoAlpha: 0, duration: 0.55, stagger: 0.07 }, "-=0.35")
      .from(".focus-detail", { y: 20, autoAlpha: 0, duration: 0.6 }, "-=0.35");
  });

  return (
    <section className="relative isolate min-h-screen overflow-hidden bg-[#050507] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="pointer-events-none absolute -right-[0.25em] top-1/2 -translate-y-1/2 select-none font-roboto text-[26vw] font-bold leading-none text-white/[0.035]">
        FOCUS
      </div>
      <div className="pointer-events-none absolute right-[16%] top-0 h-full w-px bg-white/10" />

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col px-6 py-28 md:px-10 md:py-32">
        <div className="flex items-start justify-between gap-6 border-b border-white/15 pb-6">
          <div>
            <p className="focus-eyebrow text-xs uppercase tracking-[0.28em] text-[#FC2207]">Design principles</p>
            <h2 className="focus-heading mt-3 font-roboto text-4xl font-semibold uppercase leading-none md:text-6xl">Focusing on</h2>
          </div>
          <p className="hidden max-w-52 pt-1 text-right text-xs uppercase leading-relaxed tracking-[0.16em] text-white/40 md:block">
            {activeItem.number} / 0{items.length}
          </p>
        </div>

        <div className="grid flex-1 gap-10 py-10 md:grid-cols-[minmax(0,1fr)_minmax(15rem,0.55fr)] md:items-center md:py-14">
          <div className="border-l border-white/15 pl-5 md:pl-8">
            <ul>
              {items.map((item, index) => {
                const isActive = index === activeIndex;

                return (
                  <li key={item.text} className="focus-item border-b border-white/10 last:border-b-0">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      onMouseEnter={() => setActiveIndex(index)}
                      onFocus={() => setActiveIndex(index)}
                      className="group flex w-full items-center gap-3 py-3 text-left md:gap-5 md:py-4"
                      aria-pressed={isActive}
                    >
                      <span className={`w-7 text-xs tracking-[0.16em] transition-colors duration-300 ${isActive ? "text-[#FC2207]" : "text-white/30"}`}>
                        {item.number}
                      </span>
                      <span className={`h-px flex-1 origin-left bg-[#FC2207] transition-transform duration-500 ${isActive ? "scale-x-100" : "scale-x-0"}`} />
                      <span className={`uppercase leading-none transition-all duration-500 ${item.style} ${isActive ? "translate-x-0 text-white" : "-translate-x-3 text-white/30 group-hover:text-white/65"} text-[clamp(1.85rem,5vw,4.5rem)]`}>
                        {item.text}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <aside className="focus-detail relative border border-white/15 bg-black/35 p-6 backdrop-blur-sm md:p-8">
            <div className="absolute -left-px top-6 h-12 w-px bg-[#FC2207]" />
            <p className="text-xs uppercase tracking-[0.24em] text-[#FC2207]">{activeItem.number} — {activeItem.text}</p>
            <p className="mt-6 font-playfair text-2xl leading-tight text-white md:text-3xl">{activeItem.description}</p>
            <div className="mt-10 border-t border-white/10 pt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-white/40">Move through the principles</p>
            </div>
          </aside>
        </div>

        <blockquote className="border-t border-white/15 pt-6 font-playfair text-2xl leading-tight text-white/75 md:text-4xl">
          “Design is not decoration. <span className="text-white">It is communication.</span>”
        </blockquote>
      </div>
    </section>
  );
};

export default Focus;
