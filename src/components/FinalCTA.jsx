import { Link } from "react-router-dom";

const FinalCTA = () => {
  return (
    <section className="relative min-h-screen isolate overflow-hidden bg-[#050507] text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 `[background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)]` `[background-size:44px_44px]`" />
      <div className="pointer-events-none absolute right-[14%] top-0 h-full w-px bg-white/10" />

      <div className="relative mx-auto grid pt-44 min-h-[80vh] max-w-7xl content-center gap-14 px-6 py-24 md:px-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(19rem,0.55fr)] lg:gap-20 border-t border-white/15">
        <div>
          <div className="flex items-center gap-3 text-xs uppercase tracking-[0.24em] text-white/45">
            <span className="h-px w-8 bg-[#FC2207]" />
            Available for selected projects
          </div>

          <h2 className="mt-10 font-roboto text-[clamp(3.8rem,9vw,9.5rem)] font-semibold uppercase leading-[0.76] tracking-[-0.09em]">
            Let’s make
            <span className="block font-playfair font-normal tracking-[-0.065em] text-white/70">
              something
            </span>
            <span className="block text-[#FC2207]">move.</span>
          </h2>
        </div>

        <div className="relative flex flex-col justify-end bg-black border border-white/15 p-4">
          <span className="pointer-events-none absolute left-0 -top-1 h-2.5 w-2.5 -translate-x-[45%] rounded-full bg-[#FC2207] shadow-[0_0_45px_18px_rgba(252,34,7,0.55)]" />
          <span className="pointer-events-none absolute -right-2.5 -bottom-1 h-2.5 w-2.5 -translate-x-[45%] rounded-full bg-[#FC2207] shadow-[0_0_45px_18px_rgba(252,34,7,0.55)]" />
          <p className="font-playfair text-2xl leading-tight text-white md:text-3xl border-white/15 py-3">
            Have a project, a product idea or a collaboration in mind?
          </p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/50 md:text-base">
            I am open to freelance work, focused collaborations and long-term
            digital projects.
          </p>

          <Link
            to="/contact"
            className="group mt-12 flex items-center justify-between border-y border-white/20 py-3 px-3 font-roboto text-xs font-semibold uppercase tracking-[0.3em] transition-colors hover:border-[#FC2207] hover:text-[#FC2207] md:text-sm"
          >
            Start a conversation
            <span className="text-2xl leading-none transition-transform duration-300 group-hover:translate-x-2">
              →
            </span>
          </Link>

          <p className="mt-5 text-[0.65rem] uppercase tracking-[0.2em] text-white/35">
            // Contact — response within 24h
          </p>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
