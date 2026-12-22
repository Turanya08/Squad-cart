import { useState } from 'react'
import { Navbar, type DemoTab } from './components/Navbar'
import { Hero } from './components/Hero'
import { MarqueeRibbon } from './components/MarqueeRibbon'
import { DemoShowcase } from './components/DemoShowcase'
import { ChaosVsSquad } from './components/ChaosVsSquad'
import { HowItWorks } from './components/HowItWorks'
import { FeaturePillars } from './components/FeaturePillars'
import { RoadmapSection } from './components/RoadmapSection'
import { StartSquadCTA } from './components/StartSquadCTA'
import { Footer } from './components/Footer'

export default function App() {
  const [demoTab, setDemoTab] = useState<DemoTab>('cart')
  const [pulseKey, setPulseKey] = useState(0)

  const handleOpenDemo = (tab: DemoTab) => {
    setDemoTab(tab)
    setPulseKey((prev) => prev + 1)
    const preview = document.getElementById('preview-cart')
    if (preview) {
      preview.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <div className="min-h-screen bg-plum-deep text-white">
      <Navbar onOpenDemo={handleOpenDemo} />
      <main>
        <Hero onOpenDemo={handleOpenDemo} />
        <MarqueeRibbon />
        <DemoShowcase
          demoTab={demoTab}
          onTabChange={setDemoTab}
          pulseKey={pulseKey}
        />
        <ChaosVsSquad />
        <HowItWorks />
        <FeaturePillars onOpenDemo={handleOpenDemo} />
        <RoadmapSection />
        <StartSquadCTA onOpenDemo={handleOpenDemo} />
      </main>
      <Footer onOpenDemo={handleOpenDemo} />
    </div>
  )
}
