export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <p className="section-label">01 / Profile</p>
        <h2>Education &amp; experience</h2>
        <div className="about-grid">
          <article className="panel">
            <h3>Education</h3>
            <div className="timeline-item">
              <p className="item-title">BSc in Computer Science</p>
              <p>GPA: 3.47</p>
              <p className="muted">University: UOG</p>
              <p className="muted">Graduation year: <span className="placeholder">[Add year]</span></p>
            </div>
            <div className="timeline-item">
              <p className="item-title">Grade 12 National Exam</p>
              <p>440 points</p>
            </div>
          </article>
          <article className="panel">
            <h3>Work Experience</h3>
            <div className="timeline-item">
              <p className="item-title">ICT Teacher</p>
              <p className="muted"><span className="placeholder">[School name]</span> · <span className="placeholder">[Dates]</span></p>
            </div>
            <div className="timeline-item">
              <p className="item-title">Secretary</p>
              <p className="muted"><span className="placeholder">[Organization name]</span> · <span className="placeholder">[Dates]</span></p>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
