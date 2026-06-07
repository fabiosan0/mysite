import styles from './Education.module.css';

export default function Education() {
  const education = [
    {
      school: "Northwestern University - Kellogg School of Management",
      degree: "Professional Certificate in Product Management",
      date: "Jan 2026 - July 2026"
    },
    {
      school: "University of Oxford - Said Business School",
      degree: "Master of Business Administration (MBA)",
      date: "2014 - 2015"
    },
    {
      school: "Boston University",
      degree: "Master of Science (M.S.), Computer Information Systems",
      date: "2003 - 2006"
    },
    {
      school: "Boston University",
      degree: "Bachelor of Science (B.S.), Computer Engineering",
      date: "1998 - 2002"
    }
  ];

  const certifications = [
    "Project Management Professional (PMP)",
    "ScrumMaster (CSM)",
    "Data Science And Machine Learning: Making Data Driven Decisions",
    "PMI Certified Professional in Managing AI (PMI-CPMAI)™",
    "Private Pilot License"
  ];

  return (
    <section id="education" className={styles.education}>
      <h2 className={styles.title}>Education</h2>
      <div className={styles.grid}>
        {education.map((edu, index) => (
          <div key={index} className={styles.card}>
            <h3 className={styles.school}>{edu.school}</h3>
            <div className={styles.degree}>{edu.degree}</div>
            <div className={styles.date}>{edu.date}</div>
          </div>
        ))}
      </div>

      <h2 className={styles.certsTitle}>Certifications</h2>
      <div className={styles.certList}>
        {certifications.map((cert, index) => (
          <div key={index} className={styles.certItem}>
            <span>{cert}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
