"use client"
import { useState } from "react"
import Image from "next/image"
import PageTransition from "@/components/PageTransition"
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react"
import toast from "react-hot-toast"

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" })
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      })
      if (res.ok) {
        toast.success("Message sent! We'll get back to you soon.")
        setForm({ name: "", email: "", phone: "", subject: "", message: "" })
      } else {
        toast.error("Failed to send message. Please try again.")
      }
    } catch {
      toast.error("Something went wrong. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-72 flex items-end pb-12 overflow-hidden" style={{ paddingTop: "80px" }}>
        <div className="absolute inset-0">
          <Image src="/room-balcony-1.jpg" alt="Contact" fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.62)" }} />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "8px" }}>Get in Touch</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px,6vw,68px)", fontWeight: 300, color: "white" }}>Contact Us</h1>
        </div>
      </section>

      <section className="py-24 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16">
          {/* Info */}
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>Reach Us</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(30px,4vw,42px)", fontWeight: 400, marginBottom: "16px" }}>
              {"We're"} Happy to<br /><em>Hear From You</em>
            </h2>
            <div className="divider divider-left" style={{ margin: "16px 0" }} />
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, marginBottom: "40px" }}>
              Whether you have a question about availability, need help with your reservation, or simply want to learn more about Urban Lotus Apartments, our team is here to assist.
            </p>

            <div className="flex flex-col gap-8">
              {[
                { icon: <MapPin size={20} />, title: "Location", content: "Tirana, Albania" },
                { icon: <Phone size={20} />, title: "Phone", content: "+355 69 472 8361", href: "tel:+355694728361" },
                { icon: <Mail size={20} />, title: "Email", content: "stay@urbanlotus.al", href: "mailto:stay@urbanlotus.al" },
                { icon: <Clock size={20} />, title: "Response Time", content: "We typically respond within 2 hours" },
              ].map((item) => (
                <div key={item.title} className="flex gap-4 items-start">
                  <div style={{ background: "var(--gold)", color: "white", padding: "10px", flexShrink: 0 }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", fontWeight: 500, marginBottom: "4px" }}>{item.title}</div>
                    {item.href ? (
                      <a href={item.href} style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--gold)" }} className="hover:underline">{item.content}</a>
                    ) : (
                      <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)" }}>{item.content}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Form */}
          <div style={{ background: "white", padding: "40px", border: "1px solid var(--border)" }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 500, marginBottom: "32px" }}>Send a Message</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Full Name *</label>
                  <input
                    className="input-field"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Phone</label>
                  <input
                    className="input-field"
                    placeholder="Your phone"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  />
                </div>
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Email *</label>
                <input
                  type="email"
                  className="input-field"
                  placeholder="your@email.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Subject *</label>
                <input
                  className="input-field"
                  placeholder="How can we help?"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  required
                />
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Message *</label>
                <textarea
                  className="input-field"
                  rows={5}
                  placeholder="Write your message here..."
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  required
                  style={{ resize: "vertical" }}
                />
              </div>
              <button type="submit" disabled={loading} className="btn-gold flex items-center justify-center gap-2" style={{ marginTop: "8px" }}>
                {loading ? (
                  <span>Sending...</span>
                ) : (
                  <>
                    <Send size={16} />
                    <span>Send Message</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
