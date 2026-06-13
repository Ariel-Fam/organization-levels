"use client"

import { useEffect, useRef, useState } from "react"
import { Navbar } from "../components/Navbar"
import { Hero } from "../components/Hero"
import { HierarchyOverview } from "../components/HierarchyOverview"
import { LevelSection } from "../components/LevelSection"
import { EmergenceSection } from "../components/EmergenceSection"
import { SummarySection } from "../components/SummarySection"
import { levelsData } from "../data/levels"

function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0)
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        height: 3,
        zIndex: 100,
        backgroundColor: "transparent",
        pointerEvents: "none",
      }}
      aria-hidden="true"
    >
      <div
        style={{
          height: "100%",
          backgroundColor: "#2563EB",
          width: `${progress}%`,
          transition: "width 0.1s linear",
        }}
      />
    </div>
  )
}

export function AppClient() {
  const levelsRef = useRef<HTMLDivElement>(null)

  const scrollToLevels = () => {
    if (levelsRef.current) {
      levelsRef.current.scrollIntoView({ behavior: "smooth" })
    }
  }

  const scrollToOverview = () => {
    const el = document.getElementById("overview")
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  const returnToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  return (
    <div
      style={{
        fontFamily: "'Inter', sans-serif",
        backgroundColor: "var(--app-bg)",
        color: "var(--app-text)",
        overflowX: "hidden",
        transition: "background 0.2s, color 0.2s",
      }}
    >
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero onExplore={scrollToLevels} onOverview={scrollToOverview} />

        <HierarchyOverview />

        <div ref={levelsRef} id="levels">
          {levelsData.map((level, i) => (
            <LevelSection key={level.level} data={level} isFlipped={i % 2 !== 0} />
          ))}
        </div>

        <EmergenceSection />

        <SummarySection onReturnToTop={returnToTop} />
      </main>

      <footer
        style={{
          backgroundColor: "#111827",
          color: "#9CA3AF",
          padding: "32px 24px",
          textAlign: "center",
          borderTop: "1px solid #1F2937",
        }}
      >
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <p
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 12,
              margin: 0,
              letterSpacing: "0.04em",
            }}
          >
            From Matter to Human Life - A visual journey from particles to being
          </p>
        </div>
      </footer>
    </div>
  )
}
