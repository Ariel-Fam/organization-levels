import { useEffect, useRef } from "react"
import { HierarchyPathwaySVG } from "./science-svgs"

type SummarySectionProps = {
  onReturnToTop: () => void
}

const summaryItems = [
  { num: 1, label: "Fundamental Particles", note: "Quarks, Leptons, Bosons" },
  { num: 2, label: "Atoms", note: "Protons, Neutrons, Electrons" },
  { num: 3, label: "Molecules", note: "Chemical Bonds" },
  { num: 4, label: "Biomolecules", note: "Carbohydrates, Proteins, DNA, Lipids" },
  { num: 5, label: "Cells", note: "Basic unit of life" },
  { num: 6, label: "Tissues", note: "Specialized cell communities" },
  { num: 7, label: "Organs", note: "Heart, Brain, Lungs, Liver" },
  { num: 8, label: "Organ Systems", note: "Circulatory, Nervous, Digestive" },
  { num: 9, label: "Human Being", note: "37.2 trillion cells, self-regulating" },
]

const dotColors = [
  "#2563EB", "#0F766E", "#7C3AED", "#D97706",
  "#E11D48", "#2563EB", "#0F766E", "#7C3AED", "#E11D48",
]

export function SummarySection({ onReturnToTop }: SummarySectionProps) {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".summary-item")
            items.forEach((item, i) => {
              setTimeout(() => {
                ;(item as HTMLElement).style.opacity = "1"
                ;(item as HTMLElement).style.transform = "translateX(0)"
              }, i * 60)
            })
            observer.disconnect()
          }
        })
      },
      { threshold: 0.08 }
    )

    if (sectionRef.current) observer.observe(sectionRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="summary"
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
            The complete picture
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
            From Quarks to Consciousness
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1.0625rem",
              color: "var(--app-text-secondary)",
              maxWidth: 600,
              margin: "0 auto",
              lineHeight: 1.7,
            }}
          >
            Every level of life is built from the interactions of smaller systems.
            Complexity emerges through structure, organization, and connection.
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 48,
            alignItems: "start",
          }}
          className="summary-grid"
        >
          <div>
            {summaryItems.map((item, i) => (
              <div
                key={item.num}
                className="summary-item"
                style={{
                  opacity: 0,
                  transform: "translateX(-20px)",
                  transition: `opacity 0.5s ease, transform 0.5s ease`,
                  display: "flex",
                  alignItems: "center",
                  gap: 16,
                  padding: "14px 0",
                  borderBottom: i < summaryItems.length - 1 ? "1px solid var(--app-border)" : "none",
                }}
              >
                <div style={{ position: "relative", display: "flex", flexDirection: "column", alignItems: "center" }}>
                  <div
                    style={{
                      width: 36,
                      height: 36,
                      borderRadius: "50%",
                      border: `2px solid ${dotColors[i]}`,
                      backgroundColor: "var(--app-surface)",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <span
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: 12,
                        fontWeight: 700,
                        color: dotColors[i],
                      }}
                    >
                      {item.num}
                    </span>
                  </div>
                  {i < summaryItems.length - 1 && (
                    <div
                      style={{
                        position: "absolute",
                        top: 36,
                        width: 2,
                        height: 28,
                        backgroundColor: "var(--app-border)",
                      }}
                    />
                  )}
                </div>
                <div>
                  <div
                    style={{
                      fontFamily: "'Space Grotesk', sans-serif",
                      fontSize: 15,
                      fontWeight: 600,
                      color: "var(--app-text)",
                      marginBottom: 2,
                    }}
                  >
                    {item.label}
                  </div>
                  <div
                    style={{
                      fontFamily: "'Inter', sans-serif",
                      fontSize: 13,
                      color: "var(--app-text-muted)",
                    }}
                  >
                    {item.note}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div style={{ position: "sticky", top: 100 }}>
            <HierarchyPathwaySVG style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        </div>

        <div
          style={{
            marginTop: 80,
            textAlign: "center",
            padding: "48px 32px",
            backgroundColor: "var(--app-surface)",
            border: "1px solid var(--app-border)",
            borderRadius: 24,
          }}
        >
          <div
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.1rem, 2.5vw, 1.4rem)",
              fontWeight: 600,
              color: "var(--app-text)",
              lineHeight: 1.6,
              maxWidth: 640,
              margin: "0 auto 32px",
            }}
          >
            Every level of life is built from the interactions of smaller systems.
            From quarks to consciousness, complexity emerges through structure,
            organization, and connection.
          </div>
          <button
            onClick={onReturnToTop}
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 14,
              fontWeight: 600,
              color: "var(--app-text-secondary)",
              backgroundColor: "var(--app-surface-hover)",
              border: "1.5px solid var(--app-border)",
              padding: "10px 22px",
              borderRadius: 10,
              cursor: "pointer",
              transition: "background 0.15s, border-color 0.15s",
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
            }}
            onMouseEnter={(e) => {
              ;(e.currentTarget as HTMLElement).style.backgroundColor = "var(--app-surface)"
              ;(e.currentTarget as HTMLElement).style.borderColor = "var(--app-text-muted)"
            }}
            onMouseLeave={(e) => {
              ;(e.currentTarget as HTMLElement).style.backgroundColor = "var(--app-surface-hover)"
              ;(e.currentTarget as HTMLElement).style.borderColor = "var(--app-border)"
            }}
            aria-label="Return to top"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <path d="M7 12V2M2 7l5-5 5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Return to Top
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .summary-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}
