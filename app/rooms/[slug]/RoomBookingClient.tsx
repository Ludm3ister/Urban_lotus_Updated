"use client"
import { useState } from "react"
import Image from "next/image"
import PageTransition from "@/components/PageTransition"
import { Users, BedDouble, CheckCircle, ChevronLeft, ChevronRight, X } from "lucide-react"
import { useLang } from "@/components/LanguageProvider"

interface Room {
  id: string
  slug: string
  name: string
  description: string
  maxGuests: number
  pricePerNight: number
  bedType: string
  images: string[]
  amenities: string[]
}

const BOOKING_URL = "https://www.booking.com/hotel/al/urban-lotus-apartments-1.html?aid=304142&label=gen173nr-10CAEoggI46AdIM1gEaAaIAQGYATO4ARfIAQzYAQPoAQH4AQGIAgGoAgG4Aq_Ok9AGwAIB0gIkYjkyYmY2MmQtMDI1YS00NGI2LWJiZTYtOTgyOWEwYjhlMTU52AIB4AIB&sid=006ca937202c7df6de5eaa72f77a8f6d&checkin=2026-05-13&checkout=2026-05-14&dest_id=15504954&dest_type=hotel&dist=0&group_adults=4&group_children=0&hapos=1&hpos=1&no_rooms=1&req_adults=4&req_children=0&room1=A%2CA%2CA%2CA&sb_price_type=total&soh=1&sr_order=popularity&srepoch=1778706246&srpvid=e1389420093607c3&type=total&ucfs=1&#no_availability_msg"

export default function RoomBookingClient({ room }: { room: Room }) {
  const [activeImg, setActiveImg] = useState(0)
  const [lightbox, setLightbox] = useState(false)
  const { t } = useLang()

  return (
    <PageTransition>
      {/* Lightbox */}
      {lightbox && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center" onClick={() => setLightbox(false)}>
          <button className="absolute top-6 right-6 text-white" onClick={() => setLightbox(false)}><X size={28} /></button>
          <button className="absolute left-4 text-white bg-black/50 p-2 rounded-full" onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + room.images.length) % room.images.length) }}><ChevronLeft size={24} /></button>
          <div className="relative w-[90vw] h-[80vh]" onClick={(e) => e.stopPropagation()}>
            <Image src={room.images[activeImg]} alt="" fill className="object-contain" />
          </div>
          <button className="absolute right-4 text-white bg-black/50 p-2 rounded-full" onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % room.images.length) }}><ChevronRight size={24} /></button>
        </div>
      )}

      {/* Hero image */}
      <section className="relative h-screen max-h-[600px] overflow-hidden" style={{ marginTop: "72px" }}>
        <Image src={room.images[activeImg]} alt={room.name} fill className="object-cover cursor-pointer" onClick={() => setLightbox(true)} priority />
        <div className="absolute inset-0" style={{ background: "rgba(0,0,0,0.25)" }} />

        {/* Prev / Next arrows */}
        <button
          onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg - 1 + room.images.length) % room.images.length) }}
          className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center justify-center transition-all hover:scale-110"
          style={{ width: "44px", height: "44px", background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.25)", color: "white", backdropFilter: "blur(4px)" }}
          aria-label="Previous image"
        >
          <ChevronLeft size={22} />
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); setActiveImg((activeImg + 1) % room.images.length) }}
          className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center justify-center transition-all hover:scale-110"
          style={{ width: "44px", height: "44px", background: "rgba(0,0,0,0.45)", border: "1px solid rgba(255,255,255,0.25)", color: "white", backdropFilter: "blur(4px)" }}
          aria-label="Next image"
        >
          <ChevronRight size={22} />
        </button>

        {/* Image counter */}
        <div className="absolute top-4 right-4" style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", color: "white", background: "rgba(0,0,0,0.45)", padding: "4px 10px", backdropFilter: "blur(4px)" }}>
          {activeImg + 1} / {room.images.length}
        </div>

        {/* Dot indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {room.images.map((_, i) => (
            <button key={i} onClick={() => setActiveImg(i)} style={{ width: i === activeImg ? "28px" : "8px", height: "8px", borderRadius: "4px", background: i === activeImg ? "var(--gold)" : "rgba(255,255,255,0.6)", transition: "all 0.3s" }} />
          ))}
        </div>

        {/* Thumbnail strip */}
        <div className="absolute bottom-20 left-1/2 -translate-x-1/2 flex gap-2">
          {room.images.slice(0, 5).map((src, i) => (
            <div key={i} onClick={() => setActiveImg(i)} className="relative w-16 h-12 overflow-hidden cursor-pointer border-2 transition-all" style={{ borderColor: i === activeImg ? "var(--gold)" : "transparent" }}>
              <Image src={src} alt="" fill className="object-cover" />
            </div>
          ))}
        </div>
      </section>

      {/* Content */}
      <section className="py-16 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Room info */}
          <div className="lg:col-span-2">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>Urban Lotus Apartments</p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,4vw,50px)", fontWeight: 400, marginBottom: "16px" }}>{room.name}</h1>
            <div className="divider divider-left" style={{ margin: "16px 0" }} />

            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2">
                <BedDouble size={18} style={{ color: "var(--gold)" }} />
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)" }}>{room.bedType}</span>
              </div>
              <div className="flex items-center gap-2">
                <Users size={18} style={{ color: "var(--gold)" }} />
                <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)" }}>Max {room.maxGuests} guests</span>
              </div>
            </div>

            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.9, marginBottom: "32px" }}>{room.description}</p>

            {/* Amenities */}
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", marginBottom: "16px" }}>Amenities</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-12">
              {room.amenities.map((a) => (
                <div key={a} className="flex items-center gap-2">
                  <CheckCircle size={14} style={{ color: "var(--gold)", flexShrink: 0 }} />
                  <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>{a}</span>
                </div>
              ))}
            </div>

            {/* Image grid */}
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", marginBottom: "16px" }}>Gallery</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {room.images.map((src, i) => (
                <div key={i} onClick={() => { setActiveImg(i); setLightbox(true) }} className="relative h-40 overflow-hidden cursor-pointer">
                  <Image src={src} alt="" fill className="object-cover hover:scale-105 transition-transform duration-400" />
                </div>
              ))}
            </div>
          </div>

          {/* Booking sidebar */}
          <div className="lg:col-span-1">
            <div style={{ background: "white", border: "1px solid var(--border)", padding: "32px", position: "sticky", top: "100px" }}>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>{t.sidebar.availabilityRates}</p>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 400, marginBottom: "8px" }}>{t.sidebar.checkLatestPrices}</h3>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)", lineHeight: 1.8, marginBottom: "24px" }}>
                {t.sidebar.ratesVary}
              </p>
              <div style={{ borderTop: "1px solid var(--border)", paddingTop: "20px", marginBottom: "24px", display: "flex", flexDirection: "column", gap: "10px" }}>
                {t.sidebar.perks.map((item) => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle size={13} style={{ color: "var(--gold)", flexShrink: 0 }} />
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--muted)" }}>{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => window.open(BOOKING_URL, "_blank")}
                className="btn-gold w-full"
                style={{ width: "100%" }}
              >
                {t.sidebar.reserveNow}
              </button>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
