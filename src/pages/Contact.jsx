import DrawSvg from "../components/DrawSvg";

const Contact = () => {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] pt-10 md:pt-6 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 bg-linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px) bg-size:44px_44px" />
      <div className="pointer-events-none absolute left-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute right-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute left-1/2 top-[67%] h-80 w-80 -translate-x-1/2 rounded-full bg-[#FC2207]/10 blur-[140px]" />

      <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col px-6 py-10 md:px-10 md:py-14">
        <header>
          <div className="relative flex items-center justify-between font-roboto border-b border-t border-white/15 bg-[#050507] py-5 text-[0.65rem] uppercase tracking-[0.24em] text-white/45 md:text-xs">
            <span>// Contact channel</span>
            <span className="hidden sm:inline">Prague / Remote</span>
            <span className="text-[#FC2207]">Open for projects</span>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 translate-y-1/2 rounded-full bg-[#FC2207] shadow-[0_0_45px_18px_rgba(252,34,7,0.55)]"
            />
          </div>
        </header>

        <div className="flex flex-1 bg-[#050507] items-center py-16 md:py-32 pb-20">
          <div className="w-full">
            <p className="mb-7 text-center font-roboto text-xs uppercase tracking-[0.28em] text-white/45">
              Have an idea worth moving?
            </p>
            <DrawSvg />
          </div>
        </div>

        <div className="grid gap-8 border-t border-white/15 pt-7 md:grid-cols-[minmax(0,1fr)_minmax(17rem,0.62fr)] md:gap-16">
          <div className="ml-5 md:ml-26 max-w-xl">
            <p className="ml-6 max-w-2xs md:max-w-lg mt-10 md:mt-2 font-playfair text-xl leading-tight text-white md:text-3xl">
              I craft bold digital experiences for brands with a story to tell.
            </p>
            <a
              href="mailto:ales.krejzl@gmail.com"
              className="mt-6 ml-10 md:ml-12 inline-flex border-b border-[#FC2207] pb-2 font-roboto text-xs md:text-sm uppercase tracking-[0.14em] text-white/75 transition hover:text-[#FC2207]"
            >
              ales.krejzl@gmail.com
            </a>
          </div>

          <div className="border-l border-white/15 pl-4 pr-4 border-r mt-10 bg-[#050507]">
            <p className="text-xs uppercase tracking-[0.22em] text-white/40 border-t pt-4 border-white/15">
              Start a conversation
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Available for freelance work, selected collaborations and
              long-term digital projects.
            </p>
            <a
              href="mailto:ales.krejzl@gmail.com?subject=New%20project%20inquiry"
              className="group mt-8 flex items-center justify-between border-y border-white/20 py-4 font-roboto text-xs font-semibold uppercase tracking-[0.19em] text-white transition-colors hover:border-[#FC2207] hover:text-[#FC2207]"
            >
              Send message
              <span className="text-2xl leading-none transition-transform duration-300 group-hover:translate-x-2">
                →
              </span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
