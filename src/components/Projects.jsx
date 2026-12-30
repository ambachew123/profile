const projects = [
  {
    number: '01',
    title: 'TourGo',
    category: 'Tourism & booking platform',
    description: 'A full-stack platform focused on discovering and booking experiences around Gondar, Ethiopia.',
    stack: ['React', 'Node.js', 'Express', 'PostgreSQL'],
    live: 'https://tourgo-eta.vercel.app',
    repo: 'https://github.com/ambachew123',
  },
  {
    number: '02',
    title: 'TourGo Customer Portal',
    category: 'Dashboard experience',
    description: 'A focused customer interface for bookings, trip details, and account management.',
    stack: ['React', 'REST API', 'Tailwind'],
    live: '#',
    repo: 'https://github.com/ambachew123',
  },
  {
    number: '03',
    title: 'Full-Stack Project',
    category: 'Case study in progress',
    description: 'A clean placeholder for a third end-to-end product with authentication and persistent data.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    live: '#',
    repo: 'https://github.com/ambachew123',
  },
]

function ArrowIcon({ diagonal = false }) {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      {diagonal ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M5 12h14m-5-5 5 5-5 5" />}
    </svg>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="scroll-mt-16 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-400">03 / Projects</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">Selected work</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {projects.map((project, index) => (
            <article key={project.title} className={`group relative overflow-hidden rounded-2xl border border-slate-800 bg-slate-900/50 p-6 transition hover:border-slate-700 sm:p-8 ${index === 0 ? 'lg:col-span-2' : ''}`}>
              <div className="absolute right-0 top-0 h-32 w-32 rounded-bl-full bg-emerald-400/[0.025] transition group-hover:bg-emerald-400/[0.06]" />
              <div className="relative flex h-full flex-col">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs text-emerald-400">{project.number}</span>
                  <span className="text-xs text-slate-500">{project.category}</span>
                </div>
                <h3 className="mt-8 text-2xl font-semibold text-white sm:text-3xl">{project.title}</h3>
                <p className="mt-3 max-w-xl leading-7 text-slate-400">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="rounded-full border border-slate-800 px-3 py-1 text-xs text-slate-400">{item}</span>
                  ))}
                </div>
                <div className="mt-8 flex gap-5 text-sm font-medium">
                  {project.live !== '#' && (
                    <a href={project.live} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-emerald-400 transition hover:text-emerald-300">Live demo <ArrowIcon diagonal /></a>
                  )}
                  <a href={project.repo} target="_blank" rel="noreferrer" className="flex items-center gap-2 text-slate-300 transition hover:text-white">GitHub <ArrowIcon /></a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
