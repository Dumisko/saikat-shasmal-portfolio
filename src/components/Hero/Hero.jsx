import { getimageUrl } from '../../utils'
import styles from './Hero.module.css'


function Hero() {
  return (
    <section className={styles.container} id="home">
      <div className={styles.content}>
        <p className={styles.eyebrow}>
          <span className={styles.statusDot} />
          Full-stack developer
        </p>
        <h1 className={styles.title}>
          Hi, I’m Saikat.
          <span> I build for the web.</span>
        </h1>
        <p className={styles.description}>
          I create clean, thoughtful digital experiences with React and Node.js.
          Take a look around, explore what I’ve built, or get in touch.
        </p>
        <div className={styles.contactBtndiv}>
          <a className={styles.contactBtn} href="mailto:s.shasmal1980@gmail.com">
            Let’s talk <span aria-hidden="true">↗</span>
          </a>
          <a
            className={styles.secondaryBtn}
            href="https://drive.google.com/file/d/1y--suDY-lgEvtxXmF-P6QXHnY-CLAmGh/view?usp=sharing"
            target="_blank"
            rel="noreferrer"
          >
            View résumé <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
      <div className={styles.portraitWrap}>
        <img className={styles.heroImg} src={getimageUrl("about/saikat.png")} alt="Saikat Shasmal" />
        <div className={styles.portraitNote}>
          <span className={styles.noteMark} aria-hidden="true">✳</span>
          <span>Curious by nature.<br />Builder by choice.</span>
        </div>
        <span className={styles.portraitIndex} aria-hidden="true">01 / 04</span>
      </div>
    </section>
  )
}

export default Hero
