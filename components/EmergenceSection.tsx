import { useEffect, useRef } from "react"
import { EmergenceSVG } from "./science-svgs"

const quotes = [
  "Particles are not alive.",
  "Atoms are not conscious.",
  "Molecules are not human.",
  "But together, organized across levels, they create living systems.",
]

export function EmergenceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const items = entry.target.querySelectorAll(".emergence-item")
            items.forEach((item, i) => {
              setTimeout(() => {
                ;(item as HTMLElement).style.opacity = "1"
                ;(item as HTMLElement).style.transform = "translateY(0)"
              }, i * 100)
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
      id="emergence"
      style={{
        backgroundColor: "var(--app-bg)",
        padding: "96px 0",
      }}
    >
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 64,
            alignItems: "center",
          }}
          className="emergence-grid"
        >
          <div className="emergence-item" style={{ opacity: 0, transform: "translateY(30px)", transition: "opacity 0.7s ease, transform 0.7s ease" }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 500,
                color: "var(--app-text-muted)",
                letterSpacing: "0.12em",
                textTransform: "uppercase",
                display: "block",
                marginBottom: 14,
              }}
            >
              A key principle
            </span>
            <h2
              style={{
                fontFamily: "'Space Grotesk', sans-serif",
                fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                fontWeight: 700,
                color: "var(--app-text)",
                letterSpacing: "-0.03em",
                margin: "0 0 20px",
                lineHeight: 1.15,
              }}
            >
              The Power of{" "}
              <span style={{ color: "#7C3AED" }}>Emergence</span>
            </h2>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "1.0625rem",
                color: "var(--app-text-secondary)",
                lineHeight: 1.75,
                margin: "0 0 28px",
              }}
            >
              Emergence happens when simple parts interact and create complex
              properties that do not exist in the parts alone. New behaviors and
              capabilities arise at each level that could not have been predicted
              from the parts below.
            </p>

            <div
              style={{
                backgroundColor: "var(--app-bg-muted)",
                border: "1px solid var(--app-border)",
                borderRadius: 16,
                padding: "24px",
                marginBottom: 24,
              }}
            >
              {quotes.map((q, i) => (
                <div
                  key={i}
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: 13,
                    color: i === quotes.length - 1 ? "var(--app-text)" : "var(--app-text-muted)",
                    fontWeight: i === quotes.length - 1 ? 600 : 400,
                    lineHeight: 1.7,
                    paddingBottom: i < quotes.length - 1 ? 6 : 0,
                    borderBottom: i < quotes.length - 1 ? "1px solid var(--app-border-soft)" : "none",
                    marginBottom: i < quotes.length - 1 ? 6 : 0,
                  }}
                >
                  {q}
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "#7C3AED",
                borderRadius: 14,
                padding: "20px 24px",
              }}
            >
              <div
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: 12,
                  color: "rgba(255,255,255,0.65)",
                  marginBottom: 6,
                  letterSpacing: "0.08em",
                }}
              >
                the emergence formula
              </div>
              <div
                style={{
                  fontFamily: "'Space Grotesk', sans-serif",
                  fontSize: 15,
                  fontWeight: 600,
                  color: "#FFFFFF",
                  lineHeight: 1.5,
                }}
              >
                Simple Parts + Organization + Interaction = Complex Life
              </div>
            </div>
          </div>

          <div
            className="emergence-item"
            style={{
              opacity: 0,
              transform: "translateY(30px)",
              transition: "opacity 0.7s ease 0.2s, transform 0.7s ease 0.2s",
            }}
          >
            <EmergenceSVG style={{ width: "100%", height: "auto", display: "block" }} />
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .emergence-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
        }
      `}</style>
    </section>
  )
}
