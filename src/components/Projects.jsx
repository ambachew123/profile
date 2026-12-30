const projects = [
  {
    title: 'TourGo',
    description: 'A tourism and booking platform for discovering experiences around Gondar, Ethiopia.',
    stack: ['React', 'Node.js', 'Express', 'Neon Database'],
    live: 'https://tourgo-eta.vercel.app',
    repo: 'https://github.com/ambachew123',
  },
  {
    title: 'Portfolio / Full-Stack Project',
    description: 'A full-stack project placeholder ready to feature your next application and its key outcomes.',
    stack: ['React', 'Node.js', 'Express', 'Neon Database'],
    live: null,
    repo: 'https://github.com/ambachew123',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <p className="section-label">03 / Projects</p>
        <h2>Selected work</h2>
        <div className="projects-grid">
          {projects.map((project) => (
            <article className="panel project-card" key={project.title}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tech-list">
                {project.stack.map((item) => <span key={item}>{item}</span>)}
              </div>
              <div className="project-links">
                {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live demo ↗</a>}
                <a href={project.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
