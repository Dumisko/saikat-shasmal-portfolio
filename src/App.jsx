import styles from './App.module.css'
import About from './components/About/About'
import Contact from './components/Contacts/Contact'
import Experience from './components/Experience/Experience'
import Hero from './components/Hero/Hero'
import Navbar from './components/Navbar/Navbar'
import Projects from './components/Projects/Projects'
import Education from './components/Education/Education'


function App() {
  

  return (
    <div className={styles.App}>
      <Navbar/>
      <Hero/>
      <About />
      <Experience />
      <Education />
      <Projects />
      <Contact />
    </div>
  )
}

export default App
