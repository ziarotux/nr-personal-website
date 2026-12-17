export function HomeHero() {
  return (
    <section className="home-hero" id="home" aria-labelledby="hero-title">
      <div className="hero-grid editorial-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-eyebrow">NR. / Software Engineer</p>
          <h1 className="hero-title" id="hero-title">
            <span>Building reliable</span>
            <span>systems behind</span>
            <span>the experience.</span>
          </h1>
          <p className="hero-introduction">
            I&apos;m Nonito Ramirez, a software engineer focused on backend
            development, system integrations, and building dependable web
            applications.
          </p>
          <div className="hero-actions">
            <a className="hero-action-primary" href="#selected-work">
              Explore my work
            </a>
            <a
              className="hero-action-secondary"
              href="mailto:nonits.ramirez@gmail.com"
            >
              Get in touch
            </a>
          </div>
        </div>

        <p className="hero-location">
          <span className="location-marker" aria-hidden="true" />
          Based in the Philippines
        </p>
      </div>
    </section>
  );
}
