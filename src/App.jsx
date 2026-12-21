import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { LanguageProvider } from './context/LanguageContext'
import FluidSmoke from './components/UI/FluidSmoke'
import Navbar from './components/Navbar/Navbar'
import Hero from './components/Hero/Hero'
import AboutSection from './components/About/AboutSection'
import ExperienceEducation from './components/Experience/ExperienceEducation'
import FolderShowcase from './components/Experience/FolderShowcase'
import PortfolioSection from './components/Projects/PortfolioSection'
import Contact from './components/Contact/Contact'
import Footer from './components/Footer/Footer'
import ScrollProgress from './components/UI/ScrollProgress'
import ScrollToTop from './components/UI/ScrollToTop'

function App() {
  const [activePortfolioTab, setActivePortfolioTab] = useState('projects')
  const [projectCategory, setProjectCategory] = useState('all')

  const handleJumpToProjects = () => {
    setActivePortfolioTab('projects')
    setProjectCategory('all')
  }

  const handleSelectExperienceCategory = (category) => {
    setActivePortfolioTab('projects')
    setProjectCategory(category || 'all')
  }

  const handleSelectFolderTab = (tabId) => {
    setActivePortfolioTab(tabId || 'projects')
    if (tabId === 'projects') {
      setProjectCategory('all')
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="topo-dark relative min-h-screen overflow-x-clip bg-[#080d17] text-white">
          <div
            aria-hidden="true"
            className="bg-film-grain pointer-events-none fixed inset-0 z-0"
          />

          <FluidSmoke />
          <ScrollProgress />
          <Navbar />

          <main className="relative z-10">
            <Hero />
            <AboutSection onJumpToProjects={handleJumpToProjects} />
            <ExperienceEducation
              onSelectExperienceCategory={handleSelectExperienceCategory}
            />
            <FolderShowcase onSelectTab={handleSelectFolderTab} />

            {/* Subtle dark cobalt-cyan horizon divider */}
            <div aria-hidden="true" className="mx-auto max-w-5xl px-6">
              <div className="h-px w-full bg-linear-to-r from-transparent via-[#38bdf8]/35 to-transparent" />
            </div>

            <PortfolioSection
              activeTab={activePortfolioTab}
              onTabChange={setActivePortfolioTab}
              activeCategory={projectCategory}
              onCategoryChange={setProjectCategory}
            />
            <Contact />
            <Footer />
          </main>

          <ScrollToTop />
        </div>
      </LanguageProvider>
    </MotionConfig>
  )
}

export default App
