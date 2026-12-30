export default function About() {
  return (
    <section id="about" className="scroll-mt-16 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.7fr_1.3fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-400">01 / About</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Problem solver.<br />Product builder.</h2>
        </div>
        <div className="border-l border-slate-800 pl-6 sm:pl-10">
          <p className="max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl sm:leading-9">
            I'm passionate about breaking down real problems and turning them into clear, maintainable systems. I enjoy working across the stack—from designing a smooth React interface to building secure APIs and structuring reliable PostgreSQL data.
          </p>
          <p className="mt-5 max-w-2xl leading-7 text-slate-400">
            My goal is simple: keep learning, write useful code, and build web applications that are practical, dependable, and genuinely helpful to the people who use them.
          </p>
        </div>
      </div>
    </section>
  )
}
