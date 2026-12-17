import { Link } from "react-router-dom";
import { mobileProjects } from "../constants";
import PostCard from "./PostCard";

const technologyNames = {
  "react.svg": "React Native",
  "expo.svg": "Expo",
  "typescripts.svg": "TypeScript",
  "firebase.svg": "Firebase",
  "tailwind.svg": "Tailwind",
  "api.svg": "API",
};

const getTechnologyName = (icon) =>
  technologyNames[icon] ?? icon.replace(/\.svg$/i, "");

export default function MobileReview() {
  const [featured, ...otherProjects] = mobileProjects
    .filter((project) => project.isReady)
    .slice(0, 5);
  if (!featured) return null;

  return (
    <div className="w-full bg-gray-300 md:pb-10">
      <div className="flex flex-wrap items-end justify-between gap-4 px-4 pt-6 md:px-8 md:pt-14">
        <div>
          <p className="font-roboto text-xs uppercase tracking-[0.2em] text-black/50">
            <span className="text-[#FC2207]">//</span> Selected work
          </p>
          <h2 className="mt-3 font-roboto text-4xl font-bold uppercase tracking-tight text-black md:text-6xl">
            Mobile apps<span className="text-[#FC2207]">.</span>
          </h2>
        </div>
        <Link
          to="/projects"
          className="border-b border-[#FC2207] pb-1 font-roboto text-xs uppercase tracking-[0.16em] text-black transition hover:text-[#FC2207]"
        >
          All projects →
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 p-2 py-4 md:gap-5 md:py-10 lg:grid-cols-4 xl:auto-rows-fr">
        <article className="group relative col-span-2 flex min-h-64 flex-col overflow-hidden bg-black p-5 text-white shadow-lg transition duration-500 hover:shadow-2xl lg:row-span-2">
          <div className="pointer-events-none absolute left-0 top-0 h-px w-0 bg-[#FC2207] transition-all duration-500 group-hover:w-full" />
          <div className="flex items-start justify-between gap-4 font-roboto text-[0.6rem] uppercase tracking-[0.18em] text-white/50 md:text-xs">
            <span>01 / Featured mobile app</span>
            <span className="text-lg text-[#FC2207]">
              {" "}
              <img
                src="/icons/link.svg"
                alt="link"
                className="w-4 h-4 md:w-5 md:h-5"
              />
            </span>
          </div>
          <div className="relative z-10 mt-6 max-w-[62%] md:mt-8">
            <h3 className="font-roboto text-2xl font-bold uppercase leading-[0.9] tracking-[-0.05em] md:text-5xl">
              {featured.title}
            </h3>
            <p className="mt-4 hidden text-xs leading-relaxed text-white/70 md:block md:text-sm">
              {featured.subTitle}
            </p>
          </div>
          <div className="pointer-events-none absolute bottom-0 right-0 h-[78%] w-[52%] overflow-hidden">
            <img
              src={featured.img}
              alt=""
              className="h-full w-full object-cover grayscale transition duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-linear-to-l from-transparent to-black/85" />
          </div>
          <div className="relative z-10 mt-auto flex items-end justify-between gap-4 border-t border-white/15 pt-4">
            <div className="flex flex-wrap gap-2 md:hidden">
              {featured.tech.map((icon) => (
                <img
                  key={icon}
                  src={`/icons/${icon}`}
                  alt={getTechnologyName(icon)}
                  className="h-4 w-4 grayscale transition duration-300 group-hover:grayscale-0 group-focus-within:grayscale-0"
                />
              ))}
            </div>
            <div className="hidden flex-wrap gap-3 font-roboto text-[0.6rem] uppercase tracking-[0.14em] text-white/55 md:flex md:text-xs">
              {featured.tech.map((icon) => (
                <span key={icon}>{getTechnologyName(icon)}</span>
              ))}
            </div>
            <Link
              to={`/projects/${featured.slug}`}
              className="border-b border-[#FC2207] pb-1 font-roboto text-[0.6rem] uppercase tracking-[0.16em] transition hover:text-[#FC2207] md:text-xs"
            >
              View project →
            </Link>
          </div>
        </article>
        {otherProjects.map((project, index) => (
          <div key={project.slug} className="relative">
            <div className="pointer-events-none absolute -top-1 -left-1 z-10 h-5 w-5 border-l border-t border-black" />
            <div className="pointer-events-none absolute -top-1 -right-1 z-10 h-5 w-5 border-r border-t border-[#FC2207]" />
            <div className="pointer-events-none absolute -bottom-1 -left-1 z-10 h-5 w-5 border-l border-b border-[#FC2207]" />
            <div className="pointer-events-none absolute -bottom-1 -right-1 z-10 h-5 w-5 border-r border-b border-black" />
            <PostCard
              title={project.title}
              image={project.img}
              tags={[
                ...project.tech.map(getTechnologyName),
                ...(project.languages?.length
                  ? [project.languages.join(" / ").toUpperCase()]
                  : []),
              ]}
              slug={project.slug}
              index={index + 1}
              mobileIcons={project.tech}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
