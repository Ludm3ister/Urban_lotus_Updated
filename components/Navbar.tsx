"use client"
import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { useLang } from "@/components/LanguageProvider"

export default function Navbar() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { lang, setLang, t } = useLang()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/rooms", label: t.nav.rooms },
    { href: "/contact", label: t.nav.contact },
  ]

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md py-3" : "bg-white/95 backdrop-blur-sm py-5"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span
            style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: "22px",
              fontWeight: 600,
              color: "var(--gold)",
              letterSpacing: "1px",
            }}
          >
            Urban Lotus
          </span>
          <span
            style={{
              fontFamily: "'Jost', sans-serif",
              fontSize: "10px",
              letterSpacing: "4px",
              textTransform: "uppercase",
              color: "var(--muted)",
            }}
          >
            Apartments
          </span>
        </Link>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Language toggle */}
        <div
          className="hidden md:flex items-center"
          style={{ border: "1px solid var(--gold)", overflow: "hidden" }}
        >
          {(["en", "sq"] as const).map((l, i) => (
            <button
              key={l}
              onClick={() => setLang(l)}
              style={{
                fontFamily: "'Jost', sans-serif",
                fontSize: "10px",
                letterSpacing: "2px",
                textTransform: "uppercase",
                padding: "6px 12px",
                background: lang === l ? "var(--gold)" : "transparent",
                color: lang === l ? "white" : "var(--gold)",
                border: "none",
                borderLeft: i === 1 ? "1px solid var(--gold)" : "none",
                cursor: "pointer",
                transition: "background 0.2s, color 0.2s",
              }}
            >
              {l === "en" ? "EN" : "AL"}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-[var(--border)] px-6 py-4 flex flex-col gap-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`nav-link ${pathname === link.href ? "active" : ""}`}
              onClick={() => setIsOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          {/* Mobile language toggle */}
          <div className="flex items-center pt-2 border-t border-[var(--border)]">
            <div style={{ border: "1px solid var(--gold)", overflow: "hidden", display: "inline-flex" }}>
              {(["en", "sq"] as const).map((l, i) => (
                <button
                  key={l}
                  onClick={() => { setLang(l); setIsOpen(false) }}
                  style={{
                    fontFamily: "'Jost', sans-serif",
                    fontSize: "10px",
                    letterSpacing: "2px",
                    textTransform: "uppercase",
                    padding: "7px 14px",
                    background: lang === l ? "var(--gold)" : "transparent",
                    color: lang === l ? "white" : "var(--gold)",
                    border: "none",
                    borderLeft: i === 1 ? "1px solid var(--gold)" : "none",
                    cursor: "pointer",
                    transition: "background 0.2s, color 0.2s",
                  }}
                >
                  {l === "en" ? "EN" : "AL"}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
