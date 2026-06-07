import styles from './Portfolio.module.css';

export default function Portfolio() {
  return (
    <section id="portfolio" className={styles.portfolio}>
      <h2 className={styles.title}>Portfolio</h2>
      <p className={styles.description}>A selection of case studies and technical deep-dives (Coming Soon).</p>
      <div className={styles.grid}>
        <div className={styles.card}>Case Study: Generative AI in Healthcare</div>
        <div className={styles.card}>Case Study: Logistics Platform Optimization</div>
        <div className={styles.card}>Technical Architecture Review</div>
      </div>
    </section>
  );
}
