import {
  EffectComposer,
  ChromaticAberration,
} from "@react-three/postprocessing";
import { BlendFunction } from "postprocessing";
import { Canvas } from "@react-three/fiber";
import AboutScene from "../components/AboutScene";
import Developer from "../components/AboutDeveloper";
import GlitchText from "../components/GlitchText";

const About = () => {
  return (
    <section className="relative w-full min-h-screen bg-[#050507] text-white overflow-hidden">
      {/* BACKGROUND CANVAS */}
      <div className="absolute inset-0 z-0">
        <Canvas
          camera={{ position: [5, -10, 18], fov: 35 }}
          gl={{
            alpha: true,
            antialias: false,
            powerPreference: "high-performance",
          }}
          dpr={[1, 1.5]}
        >
          <AboutScene />
          <EffectComposer>
            <ChromaticAberration
              blendFunction={BlendFunction.NORMAL}
              offset={[0.0015, 0.0015]}
            />
          </EffectComposer>
        </Canvas>
      </div>

      {/* GLOW */}
      <div className="absolute inset-0 z-10 pointer-events-none" />

      {/* PROFILE CONTENT */}
      <div className="relative z-20 pointer-events-none">
        <div className="mx-auto flex max-w-6xl items-center justify-between border-b border-white/15 px-6 pt-20 pb-5 font-roboto text-[0.65rem] uppercase tracking-[0.24em] text-white/45 md:px-10 md:text-xs">
          <span>// Profile 01</span>
          <span className="hidden sm:inline">Prague / Remote</span>
          <span className="text-[#FC2207]">Creative developer</span>
        </div>

        <div className="mx-auto max-w-6xl px-6 pt-10 md:px-10">
          <h1 className="max-w-5xl ml-1 font-roboto text-[clamp(3rem,7.2vw,7.5rem)] font-semibold uppercase leading-[0.78] tracking-[-0.075em]">
            I build with
            <span className="block ml-2 font-playfair font-normal tracking-[-0.065em] text-white/70">
              motion, systems
            </span>
            <span className="block ml-3 text-[#FC2207]">and feeling.</span>
          </h1>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl items-center gap-10 px-6 pb-16 md:grid-cols-2 md:gap-16 md:px-10">
          {/* MODEL */}
          <div className="relative h-105 md:h-125">
            <GlitchText>
              <p className="glitch-crt ml-5 mt-2 font-roboto text-sm uppercase tracking-[0.3em] text-white md:text-md">
                Hello, I&apos;m Alex
              </p>
            </GlitchText>
            <div className="absolute left-0 top-0 h-8 w-8 border-l border-t border-[#FC2207]/80" />
            <div className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-[#FC2207]/80" />
            <p className="absolute bottom-3 left-4 z-10 font-roboto text-[0.6rem] uppercase tracking-[0.2em] text-white/40">
              Click to interact
            </p>
            <Canvas camera={{ position: [35, 7, 0], fov: 4 }} shadows>
              <ambientLight intensity={0.6} />
              <directionalLight position={[10, 15, 10]} intensity={1.3} />
              <pointLight position={[-12, 5, 10]} intensity={2} />
              <Developer position={[-0.5, -1, 0]} />
            </Canvas>
          </div>

          {/* TEXT BLOCK */}
          <div className="border-l border-white/15 pl-6 md:pl-8">
            <p className="max-w-lg font-playfair text-2xl leading-tight text-white md:text-3xl">
              I create digital experiences where every interaction has a reason
              to exist.
            </p>

            <div className="mt-7 flex flex-wrap gap-2 font-roboto text-[0.65rem] uppercase tracking-[0.16em] text-white/65">
              {[
                "React & React-Native",
                "Expo",
                "TypeScript",
                "WebGL",
                "GSAP",
                "TailWind/NativeWind",
              ].map((technology) => (
                <span
                  key={technology}
                  className="border border-white/20 px-3 py-2"
                >
                  {technology}
                </span>
              ))}
            </div>

            <div className="mt-9 space-y-5 border-t border-white/15 pt-6">
              {[
                [
                  "01",
                  "Systems",
                  "Visual clarity, reusable structure and performance.",
                ],
                [
                  "02",
                  "Motion",
                  "Interaction that guides attention instead of distracting from it.",
                ],
                [
                  "03",
                  "Feeling",
                  "A distinct visual identity people remember.",
                ],
              ].map(([number, title, description]) => (
                <div key={number} className="grid grid-cols-[2.4rem_1fr] gap-3">
                  <span className="font-roboto text-xs tracking-[0.16em] text-[#FC2207]">
                    {number}
                  </span>
                  <div>
                    <h2 className="font-roboto text-xs uppercase tracking-[0.2em] text-white/80">
                      {title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-white/50">
                      {description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
