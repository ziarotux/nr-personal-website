type CareerEntry = {
  start: { label: string; dateTime: string };
  end: { label: string; dateTime?: string };
  role: string;
  responsibilities: string[];
};

const currentRole: CareerEntry = {
  start: { label: "May 2017", dateTime: "2017-05" },
  end: { label: "Present" },
  role: "Software Engineer",
  responsibilities: [
    "Maintained and enhanced existing web applications, supporting ongoing functionality and application improvements.",
    "Implemented integrations with payment gateways and third-party services.",
    "Developed custom client SSO integrations and integrated banking APIs to support interbank transfers.",
    "Integrated Shopify gift card functionality into existing systems.",
    "Developed console applications to automate reporting tasks.",
    "Built console applications to import client transaction files into databases for rewards processing, as well as generate and distribute reports to merchants.",
    "Maintained legacy applications during system modernization and contributed to development within the newer architecture.",
    "Performed application deployment, environment configuration, and production troubleshooting.",
  ],
};

const previousExperience: CareerEntry[] = [
  {
    start: { label: "March 2016", dateTime: "2016-03" },
    end: { label: "March 2017", dateTime: "2017-03" },
    role: "Junior Developer",
    responsibilities: [
      "Contributed to the development of a helpdesk system.",
      "Developed a payslip emailer.",
      "Worked on web design and backend development.",
    ],
  },
  {
    start: { label: "August 2015", dateTime: "2015-08" },
    end: { label: "March 2016", dateTime: "2016-03" },
    role: "Junior Developer",
    responsibilities: [
      "Contributed to the development of a pawnshop management system.",
      "Worked on backend functionality and user interface components.",
    ],
  },
];

function CareerEntryView({
  entry,
  current = false,
}: {
  entry: CareerEntry;
  current?: boolean;
}) {
  return (
    <article className={`career-entry${current ? " career-entry-current" : ""}`}>
      <p className="career-dates" aria-label="Employment dates">
        <time dateTime={entry.start.dateTime}>{entry.start.label}</time>
        <span aria-hidden="true">—</span>
        {entry.end.dateTime ? (
          <time dateTime={entry.end.dateTime}>{entry.end.label}</time>
        ) : (
          <span>{entry.end.label}</span>
        )}
      </p>
      <div className="career-description">
        <h4>{entry.role}</h4>
        <ul>
          {entry.responsibilities.map((responsibility) => (
            <li key={responsibility}>{responsibility}</li>
          ))}
        </ul>
      </div>
    </article>
  );
}

export function ExperienceSection() {
  return (
    <section
      className="experience-section"
      id="experience"
      aria-labelledby="experience-title"
    >
      <div className="experience-grid editorial-grid">
        <header className="experience-heading">
          <p className="eyebrow">Experience / Career history</p>
          <h2 id="experience-title">Professional experience</h2>
        </header>

        <div className="experience-groups">
          <section
            className="career-group career-group-current"
            aria-labelledby="current-title"
          >
            <h3 id="current-title">Current Role</h3>
            <CareerEntryView entry={currentRole} current />
          </section>

          <section className="career-group" aria-labelledby="previous-title">
            <h3 id="previous-title">Previous Experience</h3>
            <ol className="career-list">
              {previousExperience.map((entry) => (
                <li key={entry.start.dateTime}>
                  <CareerEntryView entry={entry} />
                </li>
              ))}
            </ol>
          </section>
        </div>
      </div>
    </section>
  );
}
