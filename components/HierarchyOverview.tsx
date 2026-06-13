import { useEffect, useRef } from "react"
import { LevelIcon } from "./science-svgs"
import { levelsData } from "../data/levels"

const hierarchySteps = [
  "Fundamental Particles",
  "Atoms",
  "Molecules",
  "Biomolecules",
  "Cells",
  "Tissues",
  "Organs",
  "Organ Systems",
  "Human Being",
]

const levelIconTypes = [
  "particles", "atom", "molecule", "biomolecule",
  "cell", "tissue", "organ", "system", "human",
] as const

const levelColors = [
  "#2563EB", "#0F766E", "#7C3AED", "#D97706",
  "#E11D48", "#2563EB", "#0F766E", "#7C3AED", "#E11D48",
]

export function HierarchyOverview() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll(".level-card").forEach((card, i) => {
              setTimeout(() => {
                ;(card as HTMLElement).style.opacity = "1"
                ;(card as HTMLElement).style.transform = "translateY(0)"
              }, i * 60)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.1 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="overview"
      style={{
        backgroundColor: "var(--app-bg-muted)",
        padding: "96px 0",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div style={{ textAlign: "center", marginBottom: 64 }}>
          <span
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 11,
              fontWeight: 500,
              color: "var(--app-text-muted)",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              display: "block",
              marginBottom: 12,
            }}
          >
            The complete hierarchy
          </span>
          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
              fontWeight: 700,
              color: "var(--app-text)",
              letterSpacing: "-0.03em",
              margin: "0 0 16px",
              lineHeight: 1.15,
            }}
          >
            Nine Levels of Organization
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              color: "var(--app-text-secondary)",
              maxWidth: 560,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Each level builds upon the previous. The interactions between components
            at each level give rise to the emergent properties of the next.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 40,
            alignItems: "start",
          }}
          className="overview-grid"
        >
          <div
            style={{
              backgroundColor: "var(--app-surface)",
              border: "1px solid var(--app-border)",
              borderRadius: 24,
              padding: "32px",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: 14,
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 24,
                paddingBottom: 16,
                borderBottom: "1px solid var(--app-border-soft)",
              }}
            >
              <div style={{ display: "flex", gap: 5 }}>
                {["#EF4444", "#F59E0B", "#10B981"].map((c) => (
                  <div key={c} style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: c }} />
                ))}
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: "#9CA3AF" }}>
                hierarchy.txt
              </span>
            </div>

            <div style={{ lineHeight: 2 }}>
              {hierarchySteps.map((step, i) => (
                <div key={step} style={{ display: "flex", flexDirection: "column" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 11,
                        color: "#9CA3AF",
                        minWidth: 20,
                      }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span style={{ color: levelColors[i], fontWeight: 600 }}>{step}</span>
                  </div>
                  {i < hierarchySteps.length - 1 && (
                    <div style={{ paddingLeft: 28, color: "#D1D5DB", fontSize: 16 }}>↓</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 12,
            }}
          >
            {levelsData.map((level, i) => (
              <div
                key={level.level}
                className="level-card"
                style={{
                  backgroundColor: "var(--app-surface)",
                  border: "1px solid var(--app-border)",
                  borderRadius: 16,
                  padding: "16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                  opacity: 0,
                  transform: "translateY(20px)",
                  transition: "opacity 0.5s ease, transform 0.5s ease, box-shadow 0.15s",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "0 4px 16px rgba(0,0,0,0.08)"
                  ;(e.currentTarget as HTMLElement).style.borderColor = level.accent
                }}
                onMouseLeave={(e) => {
                  ;(e.currentTarget as HTMLElement).style.boxShadow = "none"
                  ;(e.currentTarget as HTMLElement).style.borderColor = "var(--app-border)"
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: 10,
                      backgroundColor: `${level.accent}14`,
                      border: `1px solid ${level.accent}30`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <LevelIcon
                      type={levelIconTypes[i]}
                      accent={level.accent}
                      style={{ width: 22, height: 22 }}
                    />
                  </div>
                  <div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 10,
                        color: level.accent,
                        fontWeight: 600,
                        letterSpacing: "0.06em",
                      }}
                    >
                      LEVEL {level.level}
                    </div>
                    <div
                      style={{
                        fontFamily: "'Space Grotesk', sans-serif",
                        fontSize: 13,
                        fontWeight: 600,
                        color: "var(--app-text)",
                        lineHeight: 1.3,
                      }}
                    >
                      {level.title}
                    </div>
                  </div>
                </div>
                <p
                  style={{
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 12,
                    color: "var(--app-text-muted)",
                    lineHeight: 1.55,
                    margin: 0,
                  }}
                >
                  {level.subtitle}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .overview-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
