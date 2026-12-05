import { getimageUrl } from '../../utils';
import styles from "./ProjectCard.module.css"

// Project records are supplied by the local projects.json catalog.
/* eslint-disable react/prop-types */
function ProjectCard({ project: { title, imageSrc, description, skills, demo, source } }) {
  return (
    <div className={styles.container}>
      <img
        src={getimageUrl(imageSrc)}
        alt={`Image of ${title}`}
        className={styles.image}
      />
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.description}>{description}</p>
      <ul className={styles.skills}>
        {skills.map((skill, id) => {
          return (
            <li key={id} className={styles.skill}>
              {skill}
            </li>
          );
        })}
      </ul>
      <div className={styles.links}>
        {demo && (
          <a href={demo} className={styles.link} target="_blank" rel="noreferrer">
            Live demo <span aria-hidden="true">↗</span>
          </a>
        )}
        {source && (
          <a href={source} className={styles.link} target="_blank" rel="noreferrer">
            Source <span aria-hidden="true">↗</span>
          </a>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
