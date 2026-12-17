export function BeyondTheCodeSection() {
  return (
    <section
      className="beyond-section"
      id="beyond-the-code"
      aria-labelledby="beyond-title"
    >
      <div className="beyond-layout editorial-grid">
        <header className="beyond-heading">
          <p className="eyebrow">Beyond the Code / Ministry</p>
          <h2 id="beyond-title">Beyond the Code</h2>
          <p>
            Church ministry is an important part of my life outside software
            engineering.
          </p>
        </header>

        <div className="beyond-story">
          <ol className="ministry-timeline">
            <li className="ministry-stage">
              <time dateTime="2013">2013</time>
              <p>
                I began serving in church as a youth. During that time, a church
                leader discipled me.
              </p>
            </li>
            <li className="ministry-stage">
              <span className="ministry-stage-label">Later</span>
              <p>
                I became part of the worship team and eventually a youth leader.
              </p>
            </li>
            <li className="ministry-stage">
              <time dateTime="2023">2023</time>
              <p>
                I was commissioned as a youth pastor at Association of Mercy
                Community Church in Mandaluyong. I serve by discipling youth,
                preaching during youth services, planning youth activities, and
                helping organize church events.
              </p>
            </li>
          </ol>

          <div className="ministry-creative-work">
            <p className="eyebrow">Creative contribution</p>
            <p>
              I also contribute creative work for the ministry, including
              posters, tarpaulin designs, T-shirt designs, and short videos.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
