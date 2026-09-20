import { useEffect, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import { LanguageProvider } from './context/LanguageContext'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import About from './components/About/About'
import Skills from './components/Skills/Skills'
import Education from './components/Education/Education'
import Experience from './components/Experience/Experience'
import Projects from './components/Projects/Projects'
import Services from './components/Services/Services'
import Statistics from './components/Statistics/Statistics'
import Testimonials from './components/Testimonials/Testimonials'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import ScrollProgress from './components/UI/ScrollProgress'
import ScrollToTop from './components/UI/ScrollToTop'
import LoadingScreen from './components/UI/LoadingScreen'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 900)
    return () => clearTimeout(timer)
  }, [])

  return (
    <ThemeProvider>
      <LanguageProvider>
        <AnimatePresence>{isLoading && <LoadingScreen />}</AnimatePresence>

        <ScrollProgress />
        <Navbar />

        <main className="bg-ink text-mist">
          <Hero />
          <About />
          <Skills />
          <Education />
          <Experience />
          <Services />
          <Projects />
          <Statistics />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
        <ScrollToTop />
      </LanguageProvider>
    </ThemeProvider>
  )
}

export default App
