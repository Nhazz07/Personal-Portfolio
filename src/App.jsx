import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import PageBackground from './components/UI/PageBackground'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import Projects from './components/Projects/Projects'
import Skills from './components/Skills/Skills'
import ExperienceRepos from './components/Experience/ExperienceRepos'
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
          <div className="relative min-h-screen bg-ink text-mist">
            <PageBackground />
            <ScrollProgress />
            <Navbar />

            <main className="relative z-10">
              <Hero />
              <Projects
                activeCategory={projectCategory}
                onCategoryChange={setProjectCategory}
              />
              <Skills />
              <ExperienceRepos
                onSelectProjectCategory={setProjectCategory}
              />
              <Contact />
            </main>

            <div className="relative z-10">
              <Footer />
            </div>
            <ScrollToTop />
          </div>
        </LanguageProvider>
      </ThemeProvider>
    </MotionConfig>
  )
}

export default App
