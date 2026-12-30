export default function Hero() {
  return (
    <section id="top" className="relative min-h-[780px] scroll-mt-16 border-b border-slate-900/80 pt-16 sm:min-h-[720px]">
      <div className="pointer-events-none absolute left-1/2 top-20 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald-500/5 blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 sm:px-8 lg:min-h-[660px] lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-emerald-400" />
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-400">Gondar, Ethiopia</p>
          </div>
          <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.055em] text-white sm:text-6xl lg:text-[76px]">
            I build ideas into <span className="text-emerald-400">working products.</span>
          </h1>
          <p className="mt-7 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            Full-stack developer crafting fast, scalable, and user-focused web applications with React, Node.js, Express, and PostgreSQL.
          </p>
          <p className="mt-3 max-w-xl text-base leading-7 text-slate-400 sm:text-lg">
            I turn thoughtful interfaces into reliable systems, from the first screen to the database.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="rounded-lg bg-emerald-400 px-5 py-3 text-center text-sm font-semibold text-slate-950 transition hover:bg-emerald-300">View Projects</a>
            <a href="#contact" className="rounded-lg border border-slate-700 px-5 py-3 text-center text-sm font-semibold text-white transition hover:border-slate-500 hover:bg-slate-900">Contact Me</a>
          </div>
        </div>

        <div className="relative mx-auto aspect-square w-full max-w-[390px] lg:mx-0 lg:ml-auto">
          <div className="absolute inset-5 rotate-6 rounded-[2.25rem] border border-emerald-400/15" />
          <div className="absolute inset-9 -rotate-3 rounded-[2rem] border border-slate-800 bg-slate-900/60 p-5 backdrop-blur-sm">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-4">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
              <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
            </div>
            <div className="mt-5 font-mono text-xs leading-6 text-slate-400 sm:text-sm">
              <p><span className="text-emerald-400">const</span> developer = {'{'}</p>
              <p className="pl-5">name: <span className="text-sky-300">'Maru Ambachew'</span>,</p>
              <p className="pl-5">role: <span className="text-sky-300">'Full-Stack'</span>,</p>
              <p className="pl-5">focus: <span className="text-sky-300">'Real impact'</span>,</p>
              <p className="pl-5">available: <span className="text-emerald-400">true</span></p>
              <p>{'}'}</p>
            </div>
            <div className="absolute bottom-5 right-5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs text-emerald-300">building...</div>
          </div>
        </div>
      </div>
    </section>
  )
}
