export default function Footer() {
  return (
    <footer className="border-t border-slate-900 px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 Maru Ambachew</p>
        <div className="flex gap-6">
          <a href="#about" className="transition hover:text-white">About</a>
          <a href="#projects" className="transition hover:text-white">Projects</a>
          <a href="#top" className="transition hover:text-white">Back to top ↑</a>
        </div>
      </div>
    </footer>
  )
}
