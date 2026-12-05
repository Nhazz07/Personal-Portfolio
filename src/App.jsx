import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import Experience from './components/Experience/Experience'
import Education from './components/Education/Education'
import Services from './components/Services/Services'
import Statistics from './components/Statistics/Statistics'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import ScrollProgress from './components/UI/ScrollProgress'
import ScrollToTop from './components/UI/ScrollToTop'

function App() {
  const [projectCategory, setProjectCategory] = useState('all')

  return (
    <MotionConfig reducedMotion="user">
      <ThemeProvider>
        <LanguageProvider>
          <ScrollProgress />
          <Navbar />

          <main className="bg-ink text-mist">
            <Hero />
            <About />
            <Projects
              activeCategory={projectCategory}
              onCategoryChange={setProjectCategory}
            />
            <Skills />
            <Experience />
            <Education />
            <Services onSelectProjectCategory={setProjectCategory} />
            <Statistics />
            <Contact />
          </main>

          <Footer />
          <ScrollToTop />
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App
