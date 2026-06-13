import { useEffect, useRef } from "react"
import gsap from "gsap"
import { HeroMatterToLifeSVG } from "./science-svgs"
import Image from "next/image"

type HeroProps = {
  onExplore: () => void
  onOverview: () => void
}

export function Hero({ onExplore, onOverview }: HeroProps) {
  const heroRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline()
      tl.from(".hero-copy > *", {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.13,
        ease: "power3.out",
        delay: 0.1,
      })
      gsap.from(".hero-svg-wrapper", {
        opacity: 0,
        x: 30,
        duration: 1,
        ease: "power3.out",
        delay: 0.3,
      })
    }, heroRef)

    return () => {
      ctx.revert()
    }
  }, [])

  return (
    <section
      ref={heroRef}
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        backgroundColor: "var(--app-bg)",
        paddingTop: 80,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "64px 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
          width: "100%",
        }}
        className="hero-grid"
      >
        <div className="hero-copy" style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div>

            <Image src="/softwareLogo.png" alt="Logo" width={100} height={700} className="mb-8" />

            <span
              style={{
                display: "inline-block",
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 12,
                fontWeight: 500,
                color: "#2563EB",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                backgroundColor: "#EFF6FF",
                padding: "4px 12px",
                borderRadius: 100,
                border: "1px solid #DBEAFE",
                marginBottom: 16,
              }}
            >
              Physics → Chemistry → Biology
            </span>
            <h1
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(2.2rem, 5vw, 3.75rem)",
                fontWeight: 700,
                color: "var(--app-text)",
                lineHeight: 1.1,
                letterSpacing: "-0.03em",
                margin: 0,
              }}
            >
              From Matter to
              <br />
              <span style={{ color: "green" }}>Human Life</span>
            </h1>
          </div>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.125rem",
              color: "var(--app-text-secondary)",
              lineHeight: 1.7,
              maxWidth: 480,
              margin: 0,
            }}
          >
            A visual journey through the levels of organization that connect
            physics, chemistry, biology, and the human body—from quarks to
            consciousness.
          </p>

          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <button
              onClick={onExplore}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                color: "var(--app-primary-button-text)",
                backgroundColor: "var(--app-primary-button)",
                padding: "12px 24px",
                borderRadius: 10,
                border: "none",
                cursor: "pointer",
                transition: "background 0.15s, transform 0.1s",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                ;(e.target as HTMLElement).style.backgroundColor = "var(--app-primary-button-hover)"
                ;(e.target as HTMLElement).style.transform = "translateY(-1px)"
              }}
              onMouseLeave={(e) => {
                ;(e.target as HTMLElement).style.backgroundColor = "var(--app-primary-button)"
                ;(e.target as HTMLElement).style.transform = "none"
              }}
              aria-label="Explore the levels"
            >
              Explore the Levels
            </button>
            <button
              onClick={onOverview}
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: 15,
                fontWeight: 600,
                color: "var(--app-text)",
                backgroundColor: "var(--app-surface)",
                padding: "12px 24px",
                borderRadius: 10,
                border: "1.5px solid var(--app-border)",
                cursor: "pointer",
                transition: "border-color 0.15s, transform 0.1s",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                ;(e.target as HTMLElement).style.borderColor = "var(--app-text-muted)"
                ;(e.target as HTMLElement).style.transform = "translateY(-1px)"
              }}
              onMouseLeave={(e) => {
                ;(e.target as HTMLElement).style.borderColor = "var(--app-border)"
                ;(e.target as HTMLElement).style.transform = "none"
              }}
              aria-label="View full hierarchy"
            >
              View Full Hierarchy
            </button>
          </div>

          <div style={{ display: "flex", gap: 24, paddingTop: 8 }}>
            {[
              { count: "9", label: "Levels" },
              { count: "37.2T", label: "Cells in the body" },
              { count: "6", label: "Quark types" },
            ].map((stat) => (
              <div key={stat.label}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: "1.25rem",
                    fontWeight: 700,
                    color: "var(--app-text)",
                  }}
                >
                  {stat.count}
                </div>
                <div
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 13,
                    color: "var(--app-text-muted)",
                  }}
                >
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-svg-wrapper" style={{ width: "100%" }}>
          <HeroMatterToLifeSVG style={{ width: "100%", height: "auto", display: "block" }} />
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
            padding-top: 40px !important;
            padding-bottom: 40px !important;
          }
          .hero-svg-wrapper {
            order: -1;
          }
        }
      `}</style>
    </section>
  )
}
