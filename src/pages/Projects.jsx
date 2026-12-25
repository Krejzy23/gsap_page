import { useState } from "react";
import { useParams, Navigate } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ProjectDetail from "../components/ProjectDetail";
import { mobileProjects, projectTypes, slidesData, slidesAppData } from "../constants";

const Projects = () => {
  const { slug } = useParams();
  const [activeType, setActiveType] = useState("all");
  const allProjects = [
    ...slidesData,
    ...slidesAppData,
    ...mobileProjects.filter((project) => project.isReady),
  ];

  if (slug) {
    const project = allProjects.find((item) => item.slug === slug);
    return project ? (
      <ProjectDetail project={project} projects={allProjects} />
    ) : (
      <Navigate to="/projects" replace />
    );
  }

  const visibleProjects =
    activeType === "all"
      ? allProjects
      : allProjects.filter((project) => project.type === activeType);

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] pt-20 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px) bg-size:44px_44px" />
      <div className="pointer-events-none absolute left-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute right-[14%] top-0 h-full w-px bg-white/10" />

      <section className="relative mx-auto max-w-7xl px-6 pb-24 md:px-10">
        <header className="relative flex items-center bg-[#050507] justify-between border-b border-t border-white/15 py-5 font-roboto text-[0.65rem] uppercase tracking-[0.24em] text-white/45 md:text-xs">
          <span>// Selected work</span>
          <span className="hidden sm:inline">Web / Web App / Mobile</span>
          <span className="text-[#FC2207]">{allProjects.length} projects</span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 translate-y-1/2 rounded-full bg-[#FC2207] shadow-[0_0_45px_18px_rgba(252,34,7,0.55)]"
          />
        </header>

        <div className="mt-14 lg:ml-24 flex flex-col justify-between gap-10 md:mt-18 md:flex-row md:items-end">
          <div className="bg-[#050507]">
            <p className="text-xs uppercase tracking-[0.28em] text-[#FC2207]">
              Built to be used
            </p>
            <h1 className="mt-5 font-roboto text-[clamp(3.7rem,8vw,8.5rem)] font-semibold uppercase leading-[0.76] tracking-[-0.08em]">
              Selected
              <span className="block ml-5 font-playfair font-normal tracking-[-0.065em] text-white/70">
                projects<span className="text-[#FC2207]">.</span>
              </span>
            </h1>
            <p className="mt-7 ml-8 max-w-xl text-sm leading-relaxed text-white/60 md:text-lg">
              Web experiences and mobile products shaped through interaction,
              clarity and visual rhythm.
            </p>
          </div>
          <div
            className="flex flex-wrap justify-center items-center md:px-10 bg-black gap-x-5 gap-y-3 border-y border-white/15 py-4 font-roboto"
            role="group"
            aria-label="Filter projects"
          >
            {projectTypes.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setActiveType(type.id)}
                className={`relative py-1 text-xs uppercase tracking-[0.16em] transition ${activeType === type.id ? "text-white" : "text-white/40 hover:text-white/75"}`}
              >
                {type.label}
                <span
                  className={`absolute -bottom-1 md:-bottom-4 left-0 h-px bg-[#FC2207] transition-all duration-300 ${activeType === type.id ? "w-full" : "w-0"}`}
                />
              </button>
            ))}
          </div>
        </div>

        {visibleProjects.length > 0 ? (
          <div className="mt-16 grid gap-5 md:mt-20 md:grid-cols-2">
            {visibleProjects.map((project, index) => (
              <ProjectCard key={project.slug} project={project} index={index} />
            ))}
          </div>
        ) : (
          <div className="mt-14 border border-dashed border-white/20 bg-white/3 px-6 py-16 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-[#FC2207]">
              Coming soon
            </p>
            <h2 className="mt-4 font-roboto text-3xl font-bold uppercase">
              Mobile apps are next
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-white/55">
              Four React Native projects will appear here with device previews,
              case studies and links as soon as their assets are ready.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default Projects;
