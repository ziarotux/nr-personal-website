const expertiseGroups = [
  {
    number: "01",
    title: "Backend Development",
    skills: [
      "C#",
      "ASP.NET MVC",
      "ASP.NET Core",
      "Web API",
      "Entity Framework",
    ],
  },
  {
    number: "02",
    title: "Databases",
    skills: ["Microsoft SQL Server", "MongoDB"],
  },
  {
    number: "03",
    title: "API & System Integration",
    skills: [
      "REST APIs",
      "SOAP APIs",
      "Payment gateway integrations",
      "Banking API integrations",
      "Custom client SSO",
      "Shopify gift card integration",
      "Third-party service integrations",
    ],
  },
  {
    number: "04",
    title: "Infrastructure & Deployment",
    skills: [
      "Azure Portal",
      "Azure Blob Storage",
      "IIS",
      "Windows Server",
      "Application deployment and configuration",
      "Production troubleshooting",
    ],
  },
  {
    number: "05",
    title: "Development Tools",
    skills: [
      "Visual Studio",
      "Visual Studio Code",
      "Git",
      "SVN",
      "GitHub",
      "Jira",
      "Postman",
    ],
  },
];

export function ExpertiseSection() {
  return (
    <section
      className="expertise-section"
      id="expertise"
      aria-labelledby="expertise-title"
    >
      <div className="expertise-layout editorial-grid">
        <header className="expertise-heading">
          <p className="eyebrow">Expertise / Technical profile</p>
          <h2 id="expertise-title">Technical expertise</h2>
        </header>

        <ol className="expertise-list">
          {expertiseGroups.map((group) => (
            <li className="expertise-group" key={group.number}>
              <span className="expertise-number" aria-hidden="true">
                {group.number}
              </span>
              <h3 className="expertise-group-title">{group.title}</h3>
              <ul className="expertise-skills">
                {group.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
