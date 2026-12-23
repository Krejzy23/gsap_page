import { Link } from "react-router-dom";

const typeLabel = {
  web: "Web page",
  webApp: "Web app",
  mobile: "Mobile app",
};

export default function ProjectCard({ project, index }) {
  const isMobile = project.type === "mobile";


  return (
    <article
      className={`group relative overflow-hidden border border-white/15 bg-white/3 transition duration-500 hover:border-[#FC2207] ${isMobile ? "md:translate-y-10" : ""}`}
    >
      <div
        className={`overflow-hidden bg-neutral-900 ${isMobile ? "aspect-5/4" : "aspect-16/10"}`}
      >
        <img
          src={project.img}
          alt="image"
          className={`h-full w-full object-cover opacity-40 transition duration-700 group-hover:scale-105 group-hover:opacity-95 ${isMobile ? "object-center" : ""}`}
        />
      </div>
      <div className="absolute inset-0 bg-linear-to-t from-black via-black/25 to-transparent" />
      <div className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-[#FC2207] transition-all duration-500 group-hover:w-full" />

      <div className="absolute left-5 top-5 flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em]">
        <span
          className={`border px-3 py-1.5 ${isMobile ? "border-[#FC2207]/60 bg-[#FC2207]/10 text-[#ff755f]" : "border-white/30 bg-black/50 text-white/80"}`}
        >
          {typeLabel[project.type]}
        </span>
        {project.languages?.length > 0 && (
          <span aria-label={`Languages: ${project.languages.join(", ").toUpperCase()}`} className="border border-white/30 bg-black/70 px-3 py-1.5 text-white/85">
            {project.languages.join(" / ").toUpperCase()}
          </span>
        )}
        <span className="font-roboto text-white/45">0{index + 1}</span>
      </div>

      <span className="pointer-events-none absolute right-4 top-2 font-roboto text-[4.5rem] font-semibold leading-none tracking-widest text-white/[0.07] md:text-[6rem]">
        0{index + 1}
      </span>

      <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
        <h2 className="font-roboto text-2xl font-bold uppercase leading-none text-white md:text-4xl">
          {project.title}
        </h2>
        <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-relaxed text-white/65 md:text-base">
          {project.subTitle}
        </p>
        <Link
          to={`/projects/${project.slug}`}
          className="mt-5 inline-flex items-center gap-3 border-b border-[#FC2207] pb-2 text-xs uppercase tracking-[0.18em] text-white transition hover:text-[#FC2207]"
        >
          View project <span className="text-lg leading-none">→</span>
        </Link>
      </div>
    </article>
  );
}
