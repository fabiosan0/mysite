import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.title}>Fabio Santana</h1>
        <h2 className={styles.subtitle}>
          <span className="text-gradient">Technical Product Manager</span>
        </h2>
        <p className={styles.description}>
          Driving innovation and operational excellence through technology. 20+ years of experience in finance, IT, healthcare, and higher education.
        </p>
        <a href="#about" className={styles.cta}>
          Discover My Journey
        </a>
      </div>
    </section>
  );
}
