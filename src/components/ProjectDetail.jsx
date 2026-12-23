import { Link } from "react-router-dom";

const typeLabel = { web: "Web page", webApp: "Web app", mobile: "Mobile app" };

const technologyNames = {
  "api.svg": "API",
  "clerk.svg": "Clerk",
  "css.svg": "CSS",
  "expo.svg": "Expo",
  "express.svg": "Express",
  "ollama.svg" : "Ollama",
  "firebase.svg": "Firebase",
  "sql.svg": "Sql",
  "gsap.svg": "GSAP",
  "motion.svg": "Framer-Motion",
  "html.svg": "HTML",
  "javascript.svg": "JavaScript",
  "jquery.svg": "jQuery",
  "mongodb.svg": "MongoDB",
  "next.svg": "Next.js",
  "nodejs.svg": "Node.js",
  "react.svg": "React",
  "redux.svg": "Redux",
  "tailwind.svg": "Tailwind",
  "typescripts.svg": "TypeScript",
  "vite.svg": "Vite",
};

export default function ProjectDetail({ project, projects }) {
  const projectIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject =
    projects[(projectIndex - 1 + projects.length) % projects.length];
  const nextProject = projects[(projectIndex + 1) % projects.length];
  const isMobile = project.type === "mobile";

  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] pt-20 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 `[background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]` `[background-size:44px_44px]`" />
      <div className="pointer-events-none absolute left-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute right-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute right-[14%] top-52 h-2.5 w-2.5 -translate-x-[45%] rounded-full bg-[#FC2207] shadow-[0_0_45px_12px_rgba(252,34,7,0.55)]" />

      <section className="relative mx-auto max-w-7xl px-6 pb-20 md:px-10">
        <header className="flex items-center justify-between border-b border-white/15 py-5 font-roboto text-[0.65rem] uppercase tracking-[0.24em] text-white/45 md:text-xs">
          <Link to="/projects" className="transition hover:text-[#FC2207]">
            ← All projects
          </Link>
          <span className="hidden sm:inline">{typeLabel[project.type]}</span>
          <span className="text-[#FC2207]">
            {String(projectIndex + 1).padStart(2, "0")} /{" "}
            {String(projects.length).padStart(2, "0")}
          </span>
        </header>

        <div className="mt-14 grid gap-10 lg:mt-18 lg:grid-cols-[minmax(0,1.15fr)_minmax(18rem,0.55fr)] lg:items-end">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-[#FC2207]">
              {typeLabel[project.type]} · Selected project
            </p>
            <h1 className="mt-5 font-roboto text-[clamp(3.7rem,8vw,8.5rem)] font-semibold uppercase leading-[0.76] tracking-[-0.08em]">
              {project.title}
            </h1>
          </div>
          <p className="border-l border-white/15 pl-6 text-base leading-relaxed text-white/65 md:pl-8 md:text-lg">
            {project.subTitle}
            {project.languages?.length > 0 && (
              <div className="mt-4">
                <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                  Languages
                </p>
                <p className="mt-2 font-roboto text-sm uppercase tracking-[0.12em] text-white/75">
                  {project.languages
                    .map(
                      (language) =>
                        ({ cs: "Czech", en: "English" })[language] ??
                        language.toUpperCase(),
                    )
                    .join(" / ")}
                </p>
              </div>
            )}
          </p>
        </div>

        <figure
          className={`relative mt-14 overflow-hidden border border-white/15 bg-black md:mt-18 ${isMobile ? "md:px-10" : ""}`}
        >
          <div className="absolute left-0 top-0 z-10 h-9 w-9 border-l border-t border-[#FC2207]" />
          <div className="absolute bottom-0 right-0 z-10 h-9 w-9 border-b border-r border-[#FC2207]" />
          <img
            src={project.img}
            alt={`${project.title} project preview`}
            className={`w-full opacity-90 ${isMobile ? "h-[40vh] min-h-75 object-contain md:h-[60vh]" : "h-[40vh] min-h-72 object-cover md:h-[58vh]"}`}
          />
          {!isMobile && (
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent" />
          )}
          <figcaption className="absolute bottom-2 left-5 z-10 font-roboto text-[0.65rem] uppercase tracking-[0.22em] text-[#FC2207]/80">
            {project.title} / Preview
          </figcaption>
        </figure>

        <div className="relative z-0 mt-10 grid gap-10 border-t border-white/15 pt-8 before:pointer-events-none before:absolute before:inset-y-0 before:left-1/2 before:-z-10 before:w-screen before:-translate-x-1/2 before:bg-[#050507] before:content-[''] md:grid-cols-[minmax(0,1fr)_minmax(16rem,0.48fr)] md:gap-16 border-b">
          <div className="mb-5">
            <p className="text-xs uppercase tracking-[0.22em] text-white/45">
              Technology stack
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {project.tech.map((icon) => (
                <span
                  key={icon}
                  className="flex items-center gap-2 border border-white/15 px-3 py-2 font-roboto text-xs uppercase tracking-[0.12em] text-white/70"
                >
                  <img src={`/icons/${icon}`} alt="" className="h-5 w-5" />
                  {technologyNames[icon] ?? icon.replace(".svg", "")}
                </span>
              ))}
            </div>
          </div>

          {(project.live || project.git) && (
            <div className="border-l border-white/15 mt-4 pl-6 md:pl-8">
              <p className="text-xs uppercase tracking-[0.22em] text-white/45">
                Explore project
              </p>
              <div className="mt-4 ">
                {project.live && (
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between py-4 font-roboto text-xs font-semibold uppercase tracking-[0.19em] text-white transition-colors hover:text-[#FC2207]"
                  >
                    Live demo{" "}
                    <span className="text-2xl mr-20 leading-none transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>
                )}
                {project.git && (
                  <a
                    href={project.git}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group flex items-center justify-between py-4 font-roboto text-xs font-semibold uppercase tracking-[0.19em] text-white transition-colors hover:text-[#FC2207] ${project.live ? "border-t border-white/15" : ""}`}
                  >
                    Repository{" "}
                    <span className="text-2xl mr-20 leading-none transition-transform duration-300 group-hover:translate-x-2">
                      →
                    </span>
                  </a>
                )}
              </div>
            </div>
          )}
        </div>

        {projects.length > 1 && (
          <nav
            className="mt-16 grid border-y border-white/15 md:grid-cols-2"
            aria-label="Project navigation z-50"
          >
            <Link
              to={`/projects/${previousProject.slug}`}
              className="group border-b border-white/15 p-6 transition hover:bg-white/3 md:border-b-0 md:border-r ml-5 md:ml-20"
            >
              <span className="text-xs uppercase tracking-[0.22em] text-white/40">
                ← Previous project
              </span>
              <span className="mt-3 block font-playfair text-2xl text-white/80 transition group-hover:text-[#FC2207]">
                {previousProject.title}
              </span>
            </Link>
            <Link
              to={`/projects/${nextProject.slug}`}
              className="group p-6 text-right transition hover:bg-white/3 mr-5 md:mr-20"
            >
              <span className="text-xs uppercase tracking-[0.22em] text-white/40">
                Next project →
              </span>
              <span className="mt-3 block font-playfair text-2xl text-white/80 transition group-hover:text-[#FC2207]">
                {nextProject.title}
              </span>
            </Link>
          </nav>
        )}
      </section>
    </main>
  );
}
