const socialLinks = [
  { label: 'Email', value: 'pergaamba03@gmail.com', href: 'mailto:pergaamba03@gmail.com' },
  { label: 'GitHub', value: 'ambachew123', href: 'https://github.com/ambachew123' },
  { label: 'LinkedIn', value: 'Available soon', href: '#' },
]

export default function Contact() {
  return (
    <section id="contact" className="scroll-mt-16 border-t border-slate-900 bg-slate-900/20 px-5 py-24 sm:px-8 lg:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr]">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-400">04 / Contact</p>
            <h2 className="mt-4 max-w-md text-4xl font-semibold leading-tight tracking-tight text-white sm:text-5xl">Have an idea?<br />Let's build it.</h2>
            <div className="mt-8 space-y-4">
              {socialLinks.map((link) => (
                <a key={link.label} href={link.href} target={link.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="group flex max-w-sm items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <p className="text-xs text-slate-500">{link.label}</p>
                    <p className="mt-1 text-sm text-slate-300 transition group-hover:text-emerald-400">{link.value}</p>
                  </div>
                  <span className="text-slate-600 transition group-hover:translate-x-1 group-hover:text-emerald-400">→</span>
                </a>
              ))}
            </div>
          </div>

          <form action="https://formspree.io/f/your-form-id" method="POST" className="grid gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 p-5 sm:grid-cols-2 sm:p-7">
            <label className="block">
              <span className="mb-2 block text-sm text-slate-400">Name</span>
              <input name="name" type="text" required placeholder="Your name" className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/60" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm text-slate-400">Email</span>
              <input name="email" type="email" required placeholder="you@example.com" className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/60" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm text-slate-400">Phone</span>
              <input name="phone" type="tel" placeholder="+251 ..." className="w-full rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/60" />
            </label>
            <label className="block sm:col-span-2">
              <span className="mb-2 block text-sm text-slate-400">Message</span>
              <textarea name="message" required rows="5" placeholder="Tell me about your project..." className="w-full resize-none rounded-lg border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400/60" />
            </label>
            <button type="submit" className="mt-1 rounded-lg bg-emerald-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-emerald-300 sm:col-span-2">Send message</button>
          </form>
        </div>
      </div>
    </section>
  )
}
