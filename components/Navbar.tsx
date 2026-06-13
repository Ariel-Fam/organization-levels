"use client"

import { useState, useEffect } from "react"
import { Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Levels", href: "#levels" },
  { label: "Emergence", href: "#emergence" },
  { label: "Summary", href: "#summary" },
]

function LogoMark() {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true" style={{ color: "var(--app-text)" }}>
      <circle cx="6" cy="6" r="3" fill="#2563EB" />
      <circle cx="14" cy="6" r="2" fill="#0F766E" />
      <circle cx="22" cy="6" r="2.5" fill="#7C3AED" />
      <path d="M6 9 L14 8 L22 8.5" stroke="#E5E7EB" strokeWidth="1.5" strokeLinecap="round" />
      <circle cx="14" cy="22" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M14 18 C11 15, 9 13, 6 9" stroke="#E5E7EB" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M14 18 C17 15, 19 13, 22 8.5" stroke="#E5E7EB" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)
  const isDark = resolvedTheme === "dark"

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle color theme"}
      title={mounted ? `Switch to ${isDark ? "light" : "dark"} mode` : "Toggle color theme"}
      style={{
        width: 38,
        height: 38,
        borderRadius: 999,
        border: "1px solid var(--app-border)",
        background: "var(--app-surface)",
        color: "var(--app-text)",
        cursor: "pointer",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        transition: "background 0.15s, border-color 0.15s, transform 0.1s",
      }}
      onMouseEnter={(e) => {
        ;(e.currentTarget as HTMLElement).style.background = "var(--app-surface-hover)"
        ;(e.currentTarget as HTMLElement).style.transform = "translateY(-1px)"
      }}
      onMouseLeave={(e) => {
        ;(e.currentTarget as HTMLElement).style.background = "var(--app-surface)"
        ;(e.currentTarget as HTMLElement).style.transform = "none"
      }}
    >
      {mounted && isDark ? <Sun size={17} /> : <Moon size={17} />}
    </button>
  )
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener("scroll", handleScroll, { passive: true })
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNav = (href: string) => {
    setMobileOpen(false)
    const el = document.querySelector(href)
    if (el) el.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <header
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: "var(--app-nav-bg)",
        borderBottom: "1px solid var(--app-border)",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(12px)" : "none",
        transition: "background 0.2s, border-color 0.2s, box-shadow 0.2s",
        boxShadow: scrolled ? "var(--app-nav-shadow)" : "none",
      }}
    >
      <nav
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 64,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
        aria-label="Main navigation"
      >
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
          aria-label="Back to top"
        >
          <LogoMark />
          <span
            style={{
              fontFamily: "'Space Grotesk', sans-serif",
              fontWeight: 600,
              fontSize: 16,
              color: "var(--app-text)",
              letterSpacing: "-0.01em",
            }}
          >
            Matter → Life
          </span>
        </button>

        <ul
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            listStyle: "none",
            margin: 0,
            padding: 0,
          }}
          className="hidden-mobile"
        >
          {navLinks.map((link) => (
            <li key={link.href}>
              <button
                onClick={() => handleNav(link.href)}
                style={{
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  fontSize: 14,
                  fontWeight: 500,
                  color: "var(--app-text-secondary)",
                  padding: "6px 14px",
                  borderRadius: 8,
                  transition: "color 0.15s, background 0.15s",
                }}
                onMouseEnter={(e) => {
                  ;(e.target as HTMLElement).style.color = "var(--app-text)"
                  ;(e.target as HTMLElement).style.background = "var(--app-surface-hover)"
                }}
                onMouseLeave={(e) => {
                  ;(e.target as HTMLElement).style.color = "var(--app-text-secondary)"
                  ;(e.target as HTMLElement).style.background = "transparent"
                }}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <ThemeToggle />

          <button
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileOpen}
            style={{
              display: "none",
              background: "none",
              border: "none",
              color: "var(--app-text)",
              cursor: "pointer",
              padding: 8,
            }}
            className="show-mobile"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              {mobileOpen ? (
                <>
                  <line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="17" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="10" x2="17" y2="10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                  <line x1="3" y1="14" x2="17" y2="14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div
          style={{
            borderTop: "1px solid var(--app-border)",
            backgroundColor: "var(--app-nav-bg)",
            padding: "12px 24px 20px",
          }}
        >
          <ul style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {navLinks.map((link) => (
              <li key={link.href}>
                <button
                  onClick={() => handleNav(link.href)}
                  style={{
                    display: "block",
                    width: "100%",
                    textAlign: "left",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: 15,
                    fontWeight: 500,
                    color: "var(--app-text)",
                    padding: "10px 0",
                    borderBottom: "1px solid var(--app-border-soft)",
                  }}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 640px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 641px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </header>
  )
}
