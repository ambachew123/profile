const skillGroups = [
  { title: 'Frontend', number: '01', skills: ['React', 'Vite', 'Tailwind CSS', 'JavaScript (ES6+)', 'HTML5/CSS3'] },
  { title: 'Backend', number: '02', skills: ['Node.js', 'Express.js', 'REST APIs', 'JWT Authentication', 'RBAC'] },
  { title: 'Data & Tools', number: '03', skills: ['PostgreSQL', 'Git & GitHub', 'Vercel', 'Render'] },
]

export default function Skills() {
  return (
    <section id="skills" className="scroll-mt-16 border-y border-slate-900 bg-slate-900/20 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-400">02 / Skills</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">My toolkit</h2>
          </div>
          <p className="hidden max-w-xs text-right text-sm leading-6 text-slate-500 sm:block">Tools I use to move from an idea to a shipped application.</p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {skillGroups.map((group) => (
            <article key={group.title} className="group rounded-2xl border border-slate-800 bg-slate-900/60 p-6 transition hover:-translate-y-1 hover:border-slate-700">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white">{group.title}</h3>
                <span className="font-mono text-xs text-slate-600">{group.number}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span key={skill} className="rounded-md border border-slate-800 bg-slate-950/70 px-3 py-2 text-sm text-slate-300 transition group-hover:border-slate-700">{skill}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
