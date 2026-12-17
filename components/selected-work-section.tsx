const caseStudies = [
  {
    number: "01",
    title: "Payment Integrations",
    description:
      "My experience includes payment gateway and third-party service integrations, alongside transaction-related processing.",
    context: [
      "Payment gateways",
      "Third-party services",
      "Transaction processing",
    ],
  },
  {
    number: "02",
    title: "Banking & Authentication",
    description:
      "Worked on banking APIs for interbank transfers and custom client single sign-on (SSO) integrations.",
    context: ["Banking APIs", "Interbank transfers", "Custom client SSO"],
  },
  {
    number: "03",
    title: "Transaction Processing & Reporting",
    description:
      "Developed C# console applications to import client transaction files into databases for rewards processing, as well as generate and distribute reports to merchants.",
    context: [
      "C# Console Applications",
      "File Processing",
      "Database Operations",
      "Rewards Processing",
      "Merchant Reporting",
    ],
  },
  {
    number: "04",
    title: "Legacy System Modernization",
    description:
      "Maintained existing systems during modernization and contributed code to newer architecture, with deployment, configuration, and production troubleshooting as part of the work.",
    context: [
      "Legacy systems",
      "Deployment and configuration",
      "Production troubleshooting",
    ],
  },
];

export function SelectedWorkSection() {
  return (
    <section
      className="selected-work-section"
      id="selected-work"
      aria-labelledby="selected-work-title"
    >
      <div className="selected-work-layout editorial-grid">
        <header className="selected-work-heading">
          <p className="eyebrow">Selected Work / Engineering</p>
          <h2 id="selected-work-title">Selected Work</h2>
          <p>
            Generalized examples from my professional experience.
          </p>
        </header>

        <ol className="selected-work-list">
          {caseStudies.map((study) => (
            <li className="selected-work-item" key={study.number}>
              <article>
                <header className="selected-work-item-heading">
                  <p className="selected-work-number">{study.number}</p>
                  <h3>{study.title}</h3>
                </header>
                <div className="selected-work-detail">
                  <p className="selected-work-description">
                    {study.description}
                  </p>
                  <div className="selected-work-context">
                    <h4>Technical context</h4>
                    <ul>
                      {study.context.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
