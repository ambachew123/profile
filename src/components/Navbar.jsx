import { useState } from 'react'

const links = [
  ['About', '#about'],
  ['Skills', '#skills'],
  ['Projects', '#projects'],
  ['Contact', '#contact'],
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/5 bg-slate-950/75 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a href="#top" className="group flex items-center gap-3 font-semibold tracking-tight" onClick={() => setOpen(false)}>
          <span className="grid h-9 w-9 place-items-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-sm text-emerald-300 transition group-hover:border-emerald-400/60">MA</span>
          <span className="text-white">maru<span className="text-emerald-400">.</span></span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="text-sm text-slate-400 transition hover:text-white">{label}</a>
          ))}
          <a href="#contact" className="rounded-full border border-emerald-400/30 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:border-emerald-400/70 hover:bg-emerald-400/10">Let's talk</a>
        </div>

        <button type="button" className="grid h-10 w-10 place-items-center rounded-lg border border-slate-800 text-slate-300 md:hidden" aria-expanded={open} aria-label="Toggle navigation" onClick={() => setOpen((value) => !value)}>
          <span className="relative h-4 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? 'top-2 rotate-45' : 'top-1'}`} />
            <span className={`absolute left-0 top-2 h-0.5 w-5 bg-current transition ${open ? 'opacity-0' : 'opacity-100'}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-current transition ${open ? 'top-2 -rotate-45' : 'top-3'}`} />
          </span>
        </button>
      </nav>

      {open && (
        <div className="border-t border-slate-800/80 bg-slate-950 px-5 py-5 md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map(([label, href]) => (
              <a key={label} href={href} className="rounded-lg px-3 py-3 text-slate-300 transition hover:bg-slate-900 hover:text-white" onClick={() => setOpen(false)}>{label}</a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
