import { useEffect, useRef } from "react"
import type { LevelData } from "../data/levels"
import {
  FundamentalParticlesSVG,
  AtomSVG,
  MoleculeBondsSVG,
  BiomoleculesSVG,
  CellsSVG,
  TissuesSVG,
  OrgansSVG,
  OrganSystemsSVG,
  HumanBeingSVG,
} from "./science-svgs"

const visualMap: Record<string, React.ComponentType<{ className?: string; accent?: string; style?: React.CSSProperties }>> = {
  particles: FundamentalParticlesSVG,
  atom: AtomSVG,
  molecule: MoleculeBondsSVG,
  biomolecule: BiomoleculesSVG,
  cell: CellsSVG,
  tissue: TissuesSVG,
  organ: OrgansSVG,
  system: OrganSystemsSVG,
  human: HumanBeingSVG,
}

type LevelSectionProps = {
  data: LevelData
  isFlipped: boolean
}

export function LevelSection({ data, isFlipped }: LevelSectionProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const Visual = visualMap[data.visual]

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (prefersReducedMotion) return

    const el = sectionRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const textEl = el.querySelector(".level-text") as HTMLElement | null
            const svgEl = el.querySelector(".level-visual") as HTMLElement | null
            if (textEl) {
              textEl.style.opacity = "1"
              textEl.style.transform = "translateY(0)"
            }
            if (svgEl) {
              svgEl.style.opacity = "1"
              svgEl.style.transform = "translateX(0)"
            }
            observer.disconnect()
          }
        })
      },
      { threshold: 0.12 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const isLight = data.level % 2 === 0

  return (
    <section
      ref={sectionRef}
      id={`level-${data.level}`}
      style={{
        backgroundColor: isLight ? "var(--app-bg-muted)" : "var(--app-bg)",
        padding: "96px 0",
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 64,
          alignItems: "center",
          flexDirection: isFlipped ? "row-reverse" : "row",
        }}
        className="level-grid"
      >
        <div
          className="level-text"
          style={{
            order: isFlipped ? 2 : 1,
            opacity: 0,
            transform: "translateY(30px)",
            transition: "opacity 0.65s ease, transform 0.65s ease",
          }}
        >
          <div style={{ marginBottom: 20 }}>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                fontWeight: 600,
                color: data.accent,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                backgroundColor: `${data.accent}12`,
                padding: "4px 10px",
                borderRadius: 100,
                border: `1px solid ${data.accent}28`,
              }}
            >
              Level {data.level}
            </span>
          </div>

          <h2
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              fontWeight: 700,
              color: "var(--app-text)",
              letterSpacing: "-0.03em",
              margin: "0 0 8px",
              lineHeight: 1.15,
            }}
          >
            {data.title}
          </h2>
          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: data.accent,
              fontWeight: 500,
              margin: "0 0 20px",
            }}
          >
            {data.subtitle}
          </p>

          <p
            style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: "1rem",
              color: "var(--app-text-secondary)",
              lineHeight: 1.75,
              margin: "0 0 28px",
            }}
          >
            {data.description}
          </p>

          <div style={{ marginBottom: 28 }}>
            {data.items.map((item) => (
              <div key={item.category} style={{ marginBottom: 12 }}>
                <div
                  style={{
                    fontFamily: "'Space Grotesk', sans-serif",
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--app-text)",
                    marginBottom: 6,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                  }}
                >
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      backgroundColor: data.accent,
                      display: "inline-block",
                      flexShrink: 0,
                    }}
                  />
                  {item.category}
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 6, paddingLeft: 18 }}>
                  {item.sub.map((s) => (
                    <span
                      key={s}
                      style={{
                        fontFamily: "'Inter', sans-serif",
                        fontSize: 12,
                        color: "var(--app-text-muted)",
                        backgroundColor: "var(--app-surface-hover)",
                        border: "1px solid var(--app-border)",
                        padding: "2px 10px",
                        borderRadius: 100,
                      }}
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{
              backgroundColor: "var(--app-surface)",
              border: "1px solid var(--app-border)",
              borderRadius: 12,
              padding: "16px 20px",
            }}
          >
            <div
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 11,
                color: "#9CA3AF",
                marginBottom: 8,
                letterSpacing: "0.08em",
              }}
            >
              structure
            </div>
            <pre
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: 13,
                color: "var(--app-text-secondary)",
                margin: 0,
                lineHeight: 1.8,
                whiteSpace: "pre",
              }}
            >
              {data.codeBlock}
            </pre>
          </div>
        </div>

        <div
          className="level-visual"
          style={{
            order: isFlipped ? 1 : 2,
            opacity: 0,
            transform: isFlipped ? "translateX(-30px)" : "translateX(30px)",
            transition: "opacity 0.65s ease 0.15s, transform 0.65s ease 0.15s",
          }}
        >
          {Visual && (
            <Visual
              accent={data.accent}
              style={{ width: "100%", height: "auto", display: "block" }}
            />
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .level-grid {
            grid-template-columns: 1fr !important;
            gap: 36px !important;
          }
          .level-text, .level-visual {
            order: unset !important;
          }
        }
      `}</style>
    </section>
  )
}
