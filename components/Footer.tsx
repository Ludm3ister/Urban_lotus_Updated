"use client"
import Link from "next/link"
import { MapPin, Phone, Mail } from "lucide-react"
import { useLang } from "@/components/LanguageProvider"

export default function Footer() {
  const { t } = useLang()

  const links = [
    { href: "/", label: t.nav.home },
    { href: "/about", label: t.nav.about },
    { href: "/rooms", label: t.nav.rooms },
    { href: "/contact", label: t.nav.contact },
  ]

  return (
    <footer style={{ background: "var(--dark)", color: "white" }}>
      <div className="max-w-6xl mx-auto px-6 py-16 grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Brand */}
        <div>
          <div className="mb-4">
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 600, color: "var(--gold-light)" }}>
              Urban Lotus
            </div>
            <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "#888" }}>
              Apartments
            </div>
          </div>
          <p style={{ color: "#aaa", fontSize: "14px", lineHeight: "1.7", fontFamily: "'Jost', sans-serif" }}>
            {t.footer.tagline}
          </p>
        </div>

        {/* Links */}
        <div>
          <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "var(--gold-light)", marginBottom: "16px" }}>
            {t.nav.navigation}
          </h4>
          <div className="flex flex-col gap-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                style={{ color: "#aaa", fontSize: "13px", fontFamily: "'Jost', sans-serif", letterSpacing: "1px", textTransform: "uppercase", transition: "color 0.2s" }}
                className="hover:text-[var(--gold-light)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>

        {/* Contact */}
        <div>
          <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "var(--gold-light)", marginBottom: "16px" }}>
            {t.nav.contact}
          </h4>
          <div className="flex flex-col gap-4">
            <div className="flex items-start gap-3">
              <MapPin size={16} style={{ color: "var(--gold)", marginTop: "2px", flexShrink: 0 }} />
              <span style={{ color: "#aaa", fontSize: "14px", fontFamily: "'Jost', sans-serif" }}>
                Tirana, Albania
              </span>
            </div>
            <a href="tel:+355694728361" className="flex items-center gap-3 hover:text-[var(--gold-light)] transition-colors">
              <Phone size={16} style={{ color: "var(--gold)", flexShrink: 0 }} />
              <span style={{ color: "#aaa", fontSize: "14px", fontFamily: "'Jost', sans-serif" }}>
                +355 69 472 8361
              </span>
            </a>
            <a href="mailto:stay@urbanlotus.al" className="flex items-center gap-3 hover:text-[var(--gold-light)] transition-colors">
              <Mail size={16} style={{ color: "var(--gold)", flexShrink: 0 }} />
              <span style={{ color: "#aaa", fontSize: "14px", fontFamily: "'Jost', sans-serif" }}>
                stay@urbanlotus.al
              </span>
            </a>
          </div>
        </div>
      </div>

      <div style={{ borderTop: "1px solid #333" }} className="px-6 py-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
          <p style={{ color: "#666", fontSize: "12px", fontFamily: "'Jost', sans-serif", letterSpacing: "1px" }}>
            © {new Date().getFullYear()} Urban Lotus Apartments. {t.footer.rights}
          </p>
          <p style={{ color: "#666", fontSize: "12px", fontFamily: "'Jost', sans-serif" }}>
            {t.footer.payment}
          </p>
        </div>
      </div>
    </footer>
  )
}
