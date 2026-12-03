import DrawSvg from "../components/DrawSvg";

const Contact = () => {
  return (
    <main className="relative isolate min-h-screen overflow-hidden bg-[#050507] pt-12 text-white">
      <div className="pointer-events-none absolute inset-0 opacity-30 [background-image:linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.06)_1px,transparent_1px)] [background-size:44px_44px]" />
      <div className="pointer-events-none absolute left-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute right-[14%] top-0 h-full w-px bg-white/10" />
      <div className="pointer-events-none absolute left-1/2 top-[67%] h-80 w-80 -translate-x-1/2 rounded-full bg-[#FC2207]/10 blur-[140px]" />

      <section className="relative mx-auto flex min-h-[calc(100vh-5rem)] max-w-7xl flex-col px-6 py-10 md:px-10 md:py-14">
        <header>
          <div className="relative flex items-center justify-between font-roboto border-b border-white/15 py-5 text-[0.65rem] uppercase tracking-[0.24em] text-white/45 md:text-xs">
            <span>// Contact channel</span>
            <span className="hidden sm:inline">Prague / Remote</span>
            <span className="text-[#FC2207]">Open for projects</span>
            <span aria-hidden="true" className="pointer-events-none absolute bottom-0 right-0 h-2 w-2 translate-y-1/2 rounded-full bg-[#FC2207] shadow-[0_0_20px_4px_rgba(252,34,7,0.5)]" />
          </div>
        </header>

        <div className="flex flex-1 items-center py-16 md:py-20">
          <div className="w-full">
            <p className="mb-7 text-center font-roboto text-xs uppercase tracking-[0.28em] text-white/45">
              Have an idea worth moving?
            </p>
            <DrawSvg />
          </div>
        </div>

        <div className="grid gap-8 border-t border-white/15 pt-7 md:grid-cols-[minmax(0,1fr)_minmax(17rem,0.62fr)] md:gap-16">
          <div>
            <p className="max-w-xl ml-2 font-playfair text-2xl leading-tight text-white md:text-3xl">
              I build expressive digital experiences for people and products with something to say.
            </p>
            <a
              href="mailto:ales.krejzl@gmail.com"
              className="mt-6 ml-3 inline-flex border-b border-[#FC2207] pb-2 font-roboto text-sm uppercase tracking-[0.14em] text-white/75 transition hover:text-[#FC2207]"
            >
              ales.krejzl@gmail.com
            </a>
          </div>

          <div className="border-l border-white/15 pl-6 md:pl-8">
            <p className="text-xs uppercase tracking-[0.22em] text-white/40">Start a conversation</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/60 md:text-base">
              Available for freelance work, selected collaborations and long-term digital projects.
            </p>
            <a
              href="mailto:ales.krejzl@gmail.com?subject=New%20project%20inquiry"
              className="group mt-8 flex items-center justify-between border-y border-white/20 py-4 font-roboto text-xs font-semibold uppercase tracking-[0.19em] text-white transition-colors hover:border-[#FC2207] hover:text-[#FC2207]"
            >
              Send message
              <span className="text-2xl leading-none transition-transform duration-300 group-hover:translate-x-2">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
