const skillGroups = [
  { title: 'Development', skills: ['JavaScript', 'React', 'Node.js', 'Express.js'] },
  { title: 'Data & Systems', skills: ['Neon Database', 'PostgreSQL', 'Database Management', 'REST APIs', 'Git & GitHub'] },
  { title: 'Professional', skills: ['ICT', 'Communication', 'Problem Solving'] },
]

export default function Skills() {
  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <p className="section-label">02 / Skills</p>
        <h2>Technical toolkit</h2>
        <div className="skills-grid">
          {skillGroups.map((group) => (
            <article className="panel skill-panel" key={group.title}>
              <h3>{group.title}</h3>
              <div className="skill-list">
                {group.skills.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
