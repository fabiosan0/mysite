import styles from './About.module.css';

export default function About() {
  const skills = [
    "Product Management", "Program Management", "Project Planning",
    "Agile/Scrum", "Machine Learning", "Generative AI", 
    "Software Implementation", "Stakeholder Management",
    "C#", ".NET", "Java", "Python", "SQL"
  ];

  return (
    <section id="about" className={styles.about}>
      <h2 className={styles.title}>About Me</h2>
      <div className={styles.grid}>
        <div className={styles.text}>
          <p>
            I am a Certified Project Manager (PMP), ScrumMaster (CSM), and MBA with over 20 years of experience across the finance, IT, healthcare, and higher education industries.
          </p>
          <p>
            My expertise lies in managing a wide spectrum of projects, from guiding small Agile teams to orchestrating company-wide, complex software implementations. I bridge the gap between highly technical teams, subject matter experts, and executive leadership to deliver transformative products.
          </p>
          <p>
            Recently, I have led the development and deployment of generative AI solutions, processing clinical data through state-of-the-art LLMs to improve healthcare outcomes.
          </p>
        </div>
        <div>
          <h3 className={styles.skillsTitle}>Top Skills & Expertise</h3>
          <div className={styles.skillsList}>
            {skills.map((skill, index) => (
              <span key={index} className={styles.skillBadge}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
