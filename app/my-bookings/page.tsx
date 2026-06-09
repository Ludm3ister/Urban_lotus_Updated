"use client"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import PageTransition from "@/components/PageTransition"
import { format } from "date-fns"
import { Calendar, Users, Key, Clock } from "lucide-react"

interface Booking {
  id: string
  entryCode: string
  checkIn: string
  checkOut: string
  guests: number
  totalCost: number
  status: string
  createdAt: string
  room: { name: string; images: string[] }
}

export default function MyBookingsPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
  }, [status, router])

  useEffect(() => {
    if ((session?.user as any)?.id) {
      fetch(`/api/bookings?userId=${(session.user as any).id}`)
        .then((r) => r.json())
        .then((data) => { setBookings(Array.isArray(data) ? data : []); setLoading(false) })
        .catch(() => setLoading(false))
    }
  }, [session])

  const now = new Date()
  const upcoming = bookings.filter((b) => new Date(b.checkOut) >= now)
  const past = bookings.filter((b) => new Date(b.checkOut) < now)

  if (status === "loading" || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ paddingTop: "72px" }}>
        <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "var(--gold)" }}>Loading...</div>
      </div>
    )
  }

  const BookingCard = ({ b }: { b: Booking }) => {
    const checkIn = new Date(b.checkIn)
    const checkOut = new Date(b.checkOut)
    const isActive = checkIn <= now && checkOut >= now
    const isPast = checkOut < now

    return (
      <div style={{ background: "white", border: "1px solid var(--border)", overflow: "hidden" }} className="flex flex-col md:flex-row">
        <div className="relative w-full md:w-48 h-40 md:h-auto flex-shrink-0">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={b.room.images?.[0] || "/room2-bedroom-1.jpg"} alt={b.room.name} className="w-full h-full object-cover" />
        </div>
        <div style={{ padding: "24px", flex: 1 }}>
          <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
            <div>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", fontWeight: 500, marginBottom: "4px" }}>{b.room.name}</h3>
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", padding: "3px 10px", background: isActive ? "#dcfce7" : isPast ? "var(--cream)" : "#fef9ee", color: isActive ? "#166534" : isPast ? "var(--muted)" : "var(--gold)", border: `1px solid ${isActive ? "#86efac" : isPast ? "var(--border)" : "var(--gold)"}` }}>
                {isActive ? "Active Stay" : isPast ? "Completed" : "Upcoming"}
              </span>
            </div>
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", fontWeight: 600, color: "var(--gold)" }}>
              €{b.totalCost.toFixed(2)}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
            <div className="flex items-center gap-2">
              <Calendar size={14} style={{ color: "var(--gold)" }} />
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>
                {format(checkIn, "dd/MM/yyyy")} — {format(checkOut, "dd/MM/yyyy")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Users size={14} style={{ color: "var(--gold)" }} />
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>
                {b.guests} guest{b.guests > 1 ? "s" : ""}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Key size={14} style={{ color: "var(--gold)" }} />
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 600, letterSpacing: "2px", color: "var(--text)" }}>
                {b.entryCode}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock size={14} style={{ color: "var(--gold)" }} />
              <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>
                Booked {format(new Date(b.createdAt), "dd MMM yyyy")}
              </span>
            </div>
          </div>

          <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--muted)", background: "var(--cream)", padding: "8px 12px", display: "inline-block" }}>
            💳 Payment: Pay at the property
          </div>
        </div>
      </div>
    )
  }

  return (
    <PageTransition>
      <section className="relative h-56 flex items-end pb-10 overflow-hidden" style={{ paddingTop: "72px" }}>
        <div className="absolute inset-0" style={{ background: "var(--dark)" }} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "8px" }}>
            Your Account
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(36px,5vw,56px)", fontWeight: 300, color: "white" }}>
            My Bookings
          </h1>
        </div>
      </section>

      <section className="py-16 px-6" style={{ background: "var(--cream)", minHeight: "60vh" }}>
        <div className="max-w-4xl mx-auto">
          {bookings.length === 0 ? (
            <div className="text-center py-24">
              <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", color: "var(--muted)", marginBottom: "16px" }}>
                No bookings yet
              </div>
              <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)", marginBottom: "32px" }}>
                {"You haven't made any reservations yet."}
              </p>
              <a href="/rooms" className="btn-gold">Browse Rooms</a>
            </div>
          ) : (
            <>
              {upcoming.length > 0 && (
                <div className="mb-12">
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: 400, marginBottom: "24px", color: "var(--text)" }}>
                    Upcoming & Active
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--gold)", marginLeft: "12px" }}>({upcoming.length})</span>
                  </h2>
                  <div className="flex flex-col gap-4">
                    {upcoming.map((b) => <BookingCard key={b.id} b={b} />)}
                  </div>
                </div>
              )}

              {past.length > 0 && (
                <div>
                  <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "30px", fontWeight: 400, marginBottom: "24px", color: "var(--text)" }}>
                    Past Stays
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)", marginLeft: "12px" }}>({past.length})</span>
                  </h2>
                  <div className="flex flex-col gap-4" style={{ opacity: 0.7 }}>
                    {past.map((b) => <BookingCard key={b.id} b={b} />)}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
