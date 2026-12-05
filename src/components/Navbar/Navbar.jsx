import { useState } from "react";
import styles from "./Navbar.module.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <a className={styles.title} href="#home" aria-label="Saikat Shasmal home">
        <span className={styles.brandMark}>S</span>
        <span>Saikat Shasmal</span>
      </a>
      <div className={styles.menu}>
        <button
          className={styles.menuBtn}
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span />
          <span />
        </button>
        <ul
          id="primary-navigation"
          className={`${styles.menuitems} ${menuOpen ? styles.menuopen : ""}`}
          onClick={() => setMenuOpen(false)}
        >
          <li><a href="#about" className={styles.navlink}>About</a></li>
          <li><a href="#experience" className={styles.navlink}>Experience</a></li>
          <li><a href="#education" className={styles.navlink}>Education</a></li>
          <li><a href="#projects" className={styles.navlink}>Projects</a></li>
          <li><a href="#contact" className={styles.contactLink}>Let’s talk <span aria-hidden="true">↗</span></a></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
