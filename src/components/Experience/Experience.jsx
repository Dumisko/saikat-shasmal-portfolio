import history from "../../Data/history.json";
import { getimageUrl } from "../../utils";
import styles from "./Experience.module.css";

function Experience() {
  const workHistory = history.filter((historyItem) => historyItem.type === "work");

  return (
    <section className={styles.container} id="experience">
      <h2 className={styles.title}>Professional Experience</h2>
      <div className={styles.content}>
        <ul className={`${styles.history} ${styles.experienceList}`}>
          {workHistory.map((historyItem) => (
            <li
              key={`${historyItem.organisation}-${historyItem.role}`}
              className={`${styles.historyItem} ${styles.workItem}`}
            >
              <img
                className={styles.historyImage}
                src={getimageUrl(historyItem.imageSrc)}
                alt={`${historyItem.organisation} wordmark`}
              />
              <div className={styles.historyItemDetails}>
                <div className={styles.historyHeading}>
                  <div>
                    <h3>{historyItem.organisation}</h3>
                    <h4>{historyItem.role}</h4>
                  </div>
                  {historyItem.endDate === "Present" && (
                    <span className={styles.currentBadge}>Current</span>
                  )}
                </div>
                <p className={styles.metadata}>
                  {historyItem.startDate} – {historyItem.endDate}
                  {historyItem.location && ` · ${historyItem.location}`}
                </p>
                <ul className={styles.responsibilities}>
                  {historyItem.experiences.map((experience) => (
                    <li key={experience}>{experience}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export default Experience;
