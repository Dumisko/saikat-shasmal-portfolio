import { getimageUrl } from "../../utils";
import styles from "./About.module.css"

function About() {
  return (
    <section className={styles.container} id="about">
      <div className={styles.heading}>
        <p className={styles.eyebrow}>A little about me</p>
        <h2 className={styles.title}>I like turning ideas into useful things.</h2>
      </div>
      <div className={styles.content}>
        <img
          src={getimageUrl("about/saikat.png")}
          alt="Me photo"
          className={styles.aboutImage}
        />

        <ul className={styles.aboutItems}>
          <li className= {styles.aboutItem}>
            <img src={getimageUrl("about/cursorIcon.png")} alt="cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Frontend Developer</h3>
              <p>I build responsive, accessible interfaces with a focus on clarity and the details that make a product feel right.</p>
            </div>
          </li>

          <li className= {styles.aboutItem}>
            <img src={getimageUrl("about/serverIcon.png")} alt="cursor icon" />
            <div className={styles.aboutItemText}>
              <h3>Backend Developer</h3>
              <p>I work with Node.js and APIs to connect polished interfaces to reliable, practical backend features.</p>
            </div>
          </li>
          <li className= {styles.aboutItem}>
            <img src={getimageUrl("about/programming.png")} alt="ui icon" />
            <div className={styles.aboutItemText}>
              <h3>Problem solver</h3>
              <p>I enjoy breaking complex problems into clear steps and keep sharpening my skills through competitive programming.</p>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

export default About;
