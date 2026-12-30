export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="container hero-grid">
        <div className="profile-column">
          <div className="profile-photo">
            <img src="/profile-photo.jpg" alt="Maru Ambachew" width="180" height="180" />
          </div>
          <p className="photo-note">Profile photo</p>
        </div>
        <div className="hero-content">
          <p className="eyebrow">Computer Science Graduate</p>
          <h1>Maru Ambachew</h1>
          <div className="name-marquee group" aria-label="Maru Ambachew">
            <div className="name-marquee-track">
              {[0, 1].map((copy) => (
                <div className="name-marquee-copy" key={copy} aria-hidden={copy === 1}>
                  <span>Maru Ambachew</span>
                  <span className="name-marquee-dot" aria-hidden="true">◆</span>
                  <span>Full-Stack Developer</span>
                  <span className="name-marquee-dot" aria-hidden="true">◆</span>
                </div>
              ))}
            </div>
          </div>
          <p className="hero-summary">Building dependable web applications with JavaScript, React, Node.js, Express.js, and Neon Database (PostgreSQL).</p>
          <dl className="personal-details">
            <div><dt>Email</dt><dd><a href="mailto:pergaamba03@gmail.com">pergaamba03@gmail.com</a></dd></div>
            <div><dt>Phone</dt><dd><a href="tel:+251906681326">0906681326</a></dd></div>
            <div><dt>Location</dt><dd>Gondar, Ethiopia</dd></div>
          </dl>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">View Projects</a>
            <a className="button button-secondary" href="/Maru-Ambachew-CV.pdf" download>Download CV</a>
          </div>
        </div>
      </div>
    </section>
  )
}
