export function AboutSection() {
  return (
    <section className="about-section" id="about" aria-labelledby="about-title">
      <div className="about-grid editorial-grid">
        <header className="about-heading">
          <p className="eyebrow">About / Background</p>
          <h2 id="about-title">Backend development, shaped by how systems work together.</h2>
        </header>

        <div className="about-copy">
          <p>
            I&apos;m a software engineer based in the Philippines. I&apos;ve been
            working professionally in software development since August 2015,
            with a primary focus on backend development.
          </p>
          <p>
            My experience includes web application development, backend
            systems, third-party integrations, payment gateways, and banking
            APIs. I also maintain existing systems as applications evolve.
          </p>
          <p>
            I value dependable solutions, practical problem-solving, and
            understanding how systems work together.
          </p>

          <div className="about-personal">
            <p className="eyebrow">Outside software</p>
            <p>
              I&apos;m also involved in church ministry. I began serving in
              youth ministry in 2013 and was commissioned as a youth pastor in
              2023.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
