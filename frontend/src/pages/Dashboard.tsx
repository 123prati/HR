import dashboardData from '../data/dashboard.json';
import styles from './Page.module.css';

export default function Dashboard() {
  return (
    <div className={styles.pageGrid}>
      <section className={styles.greetingCard}>
        <h2>{dashboardData.greeting}</h2>
        <p>Here is your HR overview and the latest company updates.</p>
      </section>

      <section className={styles.statsGrid}>
        {dashboardData.stats.map((stat) => (
          <div key={stat.label} className={styles.statCard}>
            <div className={styles.statLabel}>{stat.label}</div>
            <div className={styles.statValue}>{stat.value}</div>
            <div className={styles.statDetail}>{stat.detail}</div>
          </div>
        ))}
      </section>

      <section className={styles.announcementsCard}>
        <h3>Recent Announcements</h3>
        <ul>
          {dashboardData.announcements.map((note, index) => (
            <li key={index}>{note}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
