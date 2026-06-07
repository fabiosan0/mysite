import styles from './Experience.module.css';

export default function Experience() {
  const jobs = [
    {
      company: "Mount Sinai Health System",
      role: "Technical Product Manager",
      date: "Nov 2022 - Present",
      bullets: [
        "Managed multiple machine learning projects through their full lifecycle, including integration with Epic and Azure cloud deployment.",
        "Deployed the hospital's first generative AI project using GPT-4o for clinical notes, increasing identified surgical complications by over 50%.",
        "Coordinated backlog refinement, sprint planning, and retrospectives."
      ]
    },
    {
      company: "Americanas S.A.",
      role: "Technical Project Manager",
      date: "Aug 2015 - Jan 2022",
      bullets: [
        "Led the implementation of a custom operations management software platform managing country-wide transportation for thousands of users.",
        "Developed a PMO to oversee all IT projects in Operations (Customer Service, Logistics, Transportation)."
      ]
    },
    {
      company: "Boston Children's Hospital",
      role: "Project Manager Team Lead",
      date: "Jan 2010 - Sep 2014",
      bullets: [
        "Managed IT clinical research projects, leading cross-functional teams of developers and analysts.",
        "Delivered the Institutional Review Board (IRB) system and IBC project, significantly reducing protocol approval times."
      ]
    },
    {
      company: "L1 Identity Solutions",
      role: "Senior Software Engineer",
      date: "Aug 2006 - Jan 2010",
      bullets: [
        "Led global teams in developing 'Autotest Scheduler' and managed deployments across multiple US state DMVs.",
        "Coordinated facial recognition applications for criminal investigations."
      ]
    },
    {
      company: "Boston University Medical Center",
      role: "Software Engineer",
      date: "May 2002 - Aug 2006",
      bullets: [
        "Developed .NET and ASP.NET applications for safety information systems.",
        "Managed department SQL Server databases and created handheld inspection software."
      ]
    }
  ];

  return (
    <section id="experience" className={styles.experience}>
      <h2 className={styles.title}>Career Journey</h2>
      <div className={styles.timeline}>
        {jobs.map((job, index) => (
          <div key={index} className={styles.job}>
            <div className={styles.header}>
              <div>
                <h3 className={styles.role}>{job.role}</h3>
                <div className={styles.company}>{job.company}</div>
              </div>
              <div className={styles.date}>{job.date}</div>
            </div>
            <div className={styles.description}>
              <ul>
                {job.bullets.map((bullet, idx) => (
                  <li key={idx}>{bullet}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
