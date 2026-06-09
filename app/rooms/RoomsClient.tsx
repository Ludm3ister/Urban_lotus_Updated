"use client"
import Image from "next/image"
import Link from "next/link"
import PageTransition from "@/components/PageTransition"
import { ROOMS_DATA } from "@/lib/rooms"
import { Users, BedDouble, CheckCircle } from "lucide-react"
import { useLang } from "@/components/LanguageProvider"

export default function RoomsClient() {
  const { t } = useLang()
  const rooms = ROOMS_DATA

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-72 flex items-end pb-12 overflow-hidden" style={{ paddingTop: "80px" }}>
        <div className="absolute inset-0">
          <Image src="/room1-bedroom.jpg" alt="Rooms" fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.6)" }} />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "8px" }}>{t.rooms.ourSpaces}</p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px,6vw,68px)", fontWeight: 300, color: "white" }}>{t.rooms.title}</h1>
        </div>
      </section>

      {/* Intro */}
      <section className="py-16 px-6 text-center" style={{ background: "var(--cream)" }}>
        <div className="max-w-2xl mx-auto">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>{t.rooms.chooseYourStay}</p>
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(30px,4vw,44px)", fontWeight: 400, marginBottom: "16px" }}>
            {t.rooms.twoWord} <em>{t.rooms.exceptionalWord}</em> {t.rooms.apartmentsWord}
          </h2>
          <div className="divider" style={{ margin: "16px auto" }} />
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.8 }}>
            {t.rooms.intro}
          </p>
        </div>
      </section>

      {/* Rooms */}
      <section className="pb-24 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto flex flex-col gap-16">
          {rooms.map((room, idx) => (
            <div key={room.id} className={`grid grid-cols-1 md:grid-cols-2 gap-0 shadow-xl overflow-hidden ${idx % 2 === 1 ? "md:flex-row-reverse" : ""}`}>
              {/* Image */}
              <div className={`relative h-96 md:h-auto ${idx % 2 === 1 ? "md:order-2" : ""}`}>
                <div className="grid grid-cols-2 h-full">
                  <div className="relative col-span-2 row-span-2 h-72 md:h-full overflow-hidden">
                    <Image src={room.images[0]} alt={room.name} fill className="object-cover hover:scale-105 transition-transform duration-500" />
                  </div>
                </div>
              </div>

              {/* Info */}
              <div style={{ background: "white", padding: "48px 40px" }} className={idx % 2 === 1 ? "md:order-1" : ""}>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "10px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>
                  {t.rooms.apartmentLabel} {idx + 1}
                </p>
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(26px,3vw,36px)", fontWeight: 500, marginBottom: "16px", lineHeight: 1.2 }}>
                  {room.name}
                </h2>
                <div className="divider divider-left" style={{ margin: "16px 0" }} />
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)", lineHeight: 1.8, marginBottom: "24px" }}>
                  {room.description}
                </p>

                {/* Details */}
                <div className="flex flex-wrap gap-4 mb-6">
                  <div className="flex items-center gap-2">
                    <BedDouble size={16} style={{ color: "var(--gold)" }} />
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>{room.bedType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} style={{ color: "var(--gold)" }} />
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>{t.rooms.maxLabel} {room.maxGuests} {t.rooms.guestsLabel}</span>
                  </div>
                </div>

                {/* Amenities preview */}
                <div className="flex flex-wrap gap-2 mb-8">
                  {room.amenities.slice(0, 6).map((a) => (
                    <span key={a} className="flex items-center gap-1" style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", background: "var(--cream)", padding: "4px 10px", color: "var(--muted)" }}>
                      <CheckCircle size={11} style={{ color: "var(--gold)" }} />
                      {a}
                    </span>
                  ))}
                  {room.amenities.length > 6 && (
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--gold)" }}>+{room.amenities.length - 6} {t.rooms.moreLabel}</span>
                  )}
                </div>

                {/* CTA — price removed, replaced with booking note */}
                <div className="flex items-end justify-between flex-wrap gap-4">
                  <div>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)" }}>{t.rooms.bestRatesOn}</span>
                    <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--muted)", marginTop: "4px" }}>{t.rooms.pricesVary}</div>
                  </div>
                  <Link href={`/rooms/${room.slug}`} className="btn-gold">
                    {t.rooms.bookRoom}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section style={{ background: "white" }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>{t.rooms.gallery}</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(30px,4vw,44px)", fontWeight: 400 }}>{t.rooms.aGlimpseInside}</h2>
            <div className="divider" style={{ margin: "16px auto" }} />
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {["/room1-kitchen.jpg", "/room-balcony-2.jpg", "/room2-living.jpg", "/room-bathroom-2.jpg", "/room-kitchen-cabinets.jpg", "/room-balcony-1.jpg"].map((src) => (
              <div key={src} className="relative h-52 overflow-hidden">
                <Image src={src} alt="Room detail" fill className="object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
