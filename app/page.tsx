import Link from "next/link"
import Image from "next/image"
import PageTransition from "@/components/PageTransition"
import { REVIEWS } from "@/lib/rooms"
import { Wifi, Wind, Bath, Tv, ChefHat, CheckCircle, Eye, Users, Waves } from "lucide-react"

const highlights = [
  { label: "Free WiFi", icon: <Wifi size={22} /> },
  { label: "Air conditioning", icon: <Wind size={22} /> },
  { label: "Private bathroom", icon: <Bath size={22} /> },
  { label: "Flat-screen TV", icon: <Tv size={22} /> },
  { label: "Kitchen", icon: <ChefHat size={22} /> },
  { label: "City view", icon: <Eye size={22} /> },
  { label: "Family rooms", icon: <Users size={22} /> },
  { label: "Bath", icon: <Waves size={22} /> },
]

export default function HomePage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/room2-bedroom-1.jpg" alt="Urban Lotus Apartments" fill className="object-cover" priority />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.52)" }} />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto">
          <p className="fade-up" style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "5px", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "20px" }}>Welcome to</p>
          <h1 className="fade-up-delay-1" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(48px,8vw,88px)", fontWeight: 300, color: "white", lineHeight: 1.1, marginBottom: "24px" }}>
            Urban Lotus<br /><em>Apartments</em>
          </h1>
          <p className="fade-up-delay-2" style={{ fontFamily: "'Jost', sans-serif", fontSize: "16px", color: "rgba(255,255,255,0.8)", marginBottom: "40px", fontWeight: 300, lineHeight: 1.7 }}>
            A refined urban sanctuary in the heart of Tirana — where contemporary design meets genuine Albanian hospitality.
          </p>
          <div className="fade-up-delay-3 flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rooms" className="btn-gold">Reserve a Room</Link>
            <Link href="/about" style={{ color: "white", borderColor: "rgba(255,255,255,0.7)" }} className="btn-outline">Discover More</Link>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 z-10">
          <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "3px", color: "rgba(255,255,255,0.5)", textTransform: "uppercase" }}>Scroll</span>
          <div className="w-px h-12" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0.5), transparent)" }} />
        </div>
      </section>

      {/* Review strip */}
      <section style={{ background: "var(--gold)", padding: "22px 24px" }}>
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-3">
            <div style={{ background: "white", color: "var(--gold)", fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 700, width: "52px", height: "52px", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "8px 8px 8px 0" }}>{REVIEWS.score}</div>
            <div>
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", color: "white", fontWeight: 600 }}>{REVIEWS.label}</div>
              <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.8)" }}>{REVIEWS.count} reviews</div>
            </div>
          </div>
          {REVIEWS.categories.map((cat) => (
            <div key={cat.name} className="flex flex-col items-center">
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", color: "white", fontWeight: 600 }}>{cat.score}</span>
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.8)" }}>{cat.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* About snippet */}
      <section className="py-24 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>Our Story</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px,5vw,52px)", fontWeight: 400, lineHeight: 1.2, marginBottom: "16px" }}>
              {"Tirana's Most"}<br /><em>Intimate Retreat</em>
            </h2>
            <div className="divider divider-left" style={{ margin: "16px 0" }} />
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, marginBottom: "16px" }}>
              Urban Lotus Apartments blends the elegance of boutique hospitality with the warmth of home. Situated in the vibrant centre of Tirana, our apartments offer guests a private haven above the city.
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8, marginBottom: "32px" }}>
              With a perfect score across cleanliness, comfort and facilities, every detail — from marble-adorned bathrooms to balconies overlooking the city skyline — is crafted for your comfort.
            </p>
            <Link href="/about" className="btn-outline">Learn More</Link>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {["/room2-bedroom-1.jpg", "/room-balcony-2.jpg", "/room1-kitchen.jpg", "/room-bathroom-2.jpg"].map((src, i) => (
              <div key={src} className={`relative h-56 overflow-hidden ${i % 2 !== 0 ? "mt-8" : ""}`}>
                <Image src={src} alt="Room" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section style={{ background: "white" }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>What We Offer</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(34px,5vw,48px)", fontWeight: 400 }}>Facilities & Amenities</h2>
            <div className="divider" style={{ margin: "16px auto" }} />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {highlights.map((item) => (
              <div key={item.label} className="flex flex-col items-center text-center p-6 border border-[var(--border)] hover:border-[var(--gold)] transition-all hover:-translate-y-1 group cursor-default">
                <div style={{ color: "var(--gold)", marginBottom: "12px" }} className="group-hover:scale-110 transition-transform">{item.icon}</div>
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--text)" }}>{item.label}</span>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/rooms" className="btn-gold">View Our Rooms</Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-32 px-6 overflow-hidden">
        <div className="absolute inset-0">
          <Image src="/room-balcony-1.jpg" alt="View" fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.65)" }} />
        </div>
        <div className="relative z-10 text-center max-w-2xl mx-auto">
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px,6vw,60px)", fontWeight: 300, color: "white", marginBottom: "20px" }}>
            Ready for an <em>Unforgettable</em> Stay?
          </h2>
          <p style={{ fontFamily: "'Jost', sans-serif", color: "rgba(255,255,255,0.8)", fontSize: "15px", marginBottom: "36px", lineHeight: 1.7 }}>
            Book directly for the best rates. Pay at the property. No hidden fees.
          </p>
          <Link href="/rooms" className="btn-gold">Reserve Your Room</Link>
        </div>
      </section>
    </PageTransition>
  )
}
