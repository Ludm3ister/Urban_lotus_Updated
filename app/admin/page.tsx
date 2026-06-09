"use client"
import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import PageTransition from "@/components/PageTransition"
import { ROOMS_DATA } from "@/lib/rooms"
import toast from "react-hot-toast"
import { Save, Upload, Trash2, RefreshCw, DollarSign, Image as ImgIcon, List } from "lucide-react"
import { format } from "date-fns"

interface Booking {
  id: string
  entryCode: string
  guestName: string
  guestEmail: string
  guestPhone: string
  checkIn: string
  checkOut: string
  guests: number
  totalCost: number
  status: string
  createdAt: string
  room: { name: string }
}

interface RoomState {
  price: number
  images: string[]
}

export default function AdminPage() {
  const { data: session, status } = useSession()
  const router = useRouter()
  const [tab, setTab] = useState<"rooms" | "bookings">("rooms")
  const [roomStates, setRoomStates] = useState<Record<string, RoomState>>({})
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loadingBookings, setLoadingBookings] = useState(false)
  const [savingRoom, setSavingRoom] = useState<string | null>(null)
  const [newImageUrl, setNewImageUrl] = useState<Record<string, string>>({})

  useEffect(() => {
    if (status === "unauthenticated") router.push("/login")
    if (status === "authenticated" && (session?.user as any)?.role !== "admin") router.push("/")
  }, [status, session, router])

  // Init room states from static data
  useEffect(() => {
    const init: Record<string, RoomState> = {}
    ROOMS_DATA.forEach((r) => {
      init[r.slug] = { price: r.pricePerNight, images: [...r.images] }
    })

    // Fetch live prices from DB
    Promise.all(
      ROOMS_DATA.map((r) =>
        fetch(`/api/rooms/${r.slug}`)
          .then((res) => res.json())
          .then((data) => ({ slug: r.slug, price: data.price || r.pricePerNight, images: data.images || r.images }))
          .catch(() => ({ slug: r.slug, price: r.pricePerNight, images: r.images }))
      )
    ).then((results) => {
      const updated: Record<string, RoomState> = {}
      results.forEach(({ slug, price, images }) => {
        updated[slug] = { price, images }
      })
      setRoomStates(updated)
    })
  }, [])

  const fetchBookings = () => {
    setLoadingBookings(true)
    fetch("/api/admin/bookings")
      .then((r) => r.json())
      .then((data) => { setBookings(Array.isArray(data) ? data : []); setLoadingBookings(false) })
      .catch(() => setLoadingBookings(false))
  }

  useEffect(() => {
    if (tab === "bookings") fetchBookings()
  }, [tab])

  const saveRoom = async (slug: string) => {
    setSavingRoom(slug)
    const state = roomStates[slug]
    try {
      const res = await fetch(`/api/rooms/${slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ price: state.price, images: state.images })
      })
      if (res.ok) {
        toast.success("Room updated successfully!")
      } else {
        toast.error("Failed to update room.")
      }
    } catch {
      toast.error("Error saving room.")
    } finally {
      setSavingRoom(null)
    }
  }

  const addImage = (slug: string) => {
    const url = newImageUrl[slug]?.trim()
    if (!url) { toast.error("Enter an image URL."); return }
    setRoomStates((prev) => ({
      ...prev,
      [slug]: { ...prev[slug], images: [...prev[slug].images, url] }
    }))
    setNewImageUrl((prev) => ({ ...prev, [slug]: "" }))
  }

  const removeImage = (slug: string, idx: number) => {
    setRoomStates((prev) => ({
      ...prev,
      [slug]: { ...prev[slug], images: prev[slug].images.filter((_, i) => i !== idx) }
    }))
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ paddingTop: "72px" }}>
        <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", color: "var(--gold)" }}>Loading...</span>
      </div>
    )
  }

  return (
    <PageTransition>
      <section className="relative h-48 flex items-end pb-10 overflow-hidden" style={{ paddingTop: "72px" }}>
        <div className="absolute inset-0" style={{ background: "var(--dark)" }} />
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "8px" }}>
            Administration
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(34px,5vw,52px)", fontWeight: 300, color: "white" }}>
            Admin Panel
          </h1>
        </div>
      </section>

      <section className="py-12 px-6" style={{ background: "var(--cream)", minHeight: "70vh" }}>
        <div className="max-w-6xl mx-auto">
          {/* Tabs */}
          <div className="flex gap-0 mb-10 border-b border-[var(--border)]">
            {([
              { key: "rooms", label: "Manage Rooms", icon: <DollarSign size={15} /> },
              { key: "bookings", label: "All Bookings", icon: <List size={15} /> }
            ] as const).map((t) => (
              <button
                key={t.key}
                onClick={() => setTab(t.key)}
                className="flex items-center gap-2 px-8 py-4 transition-all"
                style={{
                  fontFamily: "'Jost', sans-serif",
                  fontSize: "12px",
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  borderBottom: tab === t.key ? "2px solid var(--gold)" : "2px solid transparent",
                  color: tab === t.key ? "var(--gold)" : "var(--muted)",
                  marginBottom: "-1px"
                }}
              >
                {t.icon} {t.label}
              </button>
            ))}
          </div>

          {/* Rooms tab */}
          {tab === "rooms" && (
            <div className="flex flex-col gap-10">
              {ROOMS_DATA.map((room) => {
                const state = roomStates[room.slug]
                if (!state) return null
                return (
                  <div key={room.slug} style={{ background: "white", border: "1px solid var(--border)", padding: "32px" }}>
                    <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 500, marginBottom: "24px" }}>
                      {room.name}
                    </h2>

                    {/* Price */}
                    <div className="mb-8">
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "8px" }}>
                        Price Per Night (€)
                      </label>
                      <div className="flex items-center gap-4">
                        <div className="relative" style={{ maxWidth: "160px" }}>
                          <span style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--gold)", fontFamily: "'Cormorant Garamond', serif", fontSize: "18px" }}>€</span>
                          <input
                            type="number"
                            className="input-field"
                            style={{ paddingLeft: "32px" }}
                            value={state.price}
                            onChange={(e) =>
                              setRoomStates((prev) => ({ ...prev, [room.slug]: { ...prev[room.slug], price: parseFloat(e.target.value) || 0 } }))
                            }
                          />
                        </div>
                        <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>/ night</span>
                      </div>
                    </div>

                    {/* Images */}
                    <div className="mb-8">
                      <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "12px" }}>
                        Room Images
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 mb-4">
                        {state.images.map((img, idx) => (
                          <div key={idx} className="relative group">
                            {/* eslint-disable-next-line @next/next/no-img-element */}
                            <img src={img} alt="" className="w-full h-28 object-cover" />
                            <button
                              onClick={() => removeImage(room.slug, idx)}
                              className="absolute top-2 right-2 bg-red-500 text-white p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                              title="Remove image"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                      {/* Add image URL */}
                      <div className="flex gap-3">
                        <input
                          className="input-field"
                          placeholder="Paste image URL to add..."
                          value={newImageUrl[room.slug] || ""}
                          onChange={(e) => setNewImageUrl((prev) => ({ ...prev, [room.slug]: e.target.value }))}
                          style={{ maxWidth: "400px" }}
                        />
                        <button onClick={() => addImage(room.slug)} className="btn-outline flex items-center gap-2 py-2 px-4">
                          <Upload size={14} /> Add
                        </button>
                      </div>
                    </div>

                    <button
                      onClick={() => saveRoom(room.slug)}
                      disabled={savingRoom === room.slug}
                      className="btn-gold flex items-center gap-2"
                    >
                      <Save size={15} />
                      {savingRoom === room.slug ? "Saving..." : "Save Changes"}
                    </button>
                  </div>
                )
              })}
            </div>
          )}

          {/* Bookings tab */}
          {tab === "bookings" && (
            <div>
              <div className="flex items-center justify-between mb-6">
                <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "28px", fontWeight: 400 }}>
                  All Reservations
                  {bookings.length > 0 && (
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--gold)", marginLeft: "12px" }}>
                      ({bookings.length})
                    </span>
                  )}
                </h2>
                <button onClick={fetchBookings} className="btn-outline flex items-center gap-2 py-2 px-4">
                  <RefreshCw size={14} /> Refresh
                </button>
              </div>

              {loadingBookings ? (
                <div style={{ textAlign: "center", padding: "48px", fontFamily: "'Cormorant Garamond', serif", fontSize: "22px", color: "var(--gold)" }}>Loading bookings...</div>
              ) : bookings.length === 0 ? (
                <div style={{ textAlign: "center", padding: "48px", fontFamily: "'Jost', sans-serif", color: "var(--muted)" }}>No bookings yet.</div>
              ) : (
                <div style={{ background: "white", border: "1px solid var(--border)", overflow: "auto" }}>
                  <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: "'Jost', sans-serif", fontSize: "13px" }}>
                    <thead>
                      <tr style={{ borderBottom: "2px solid var(--border)", background: "var(--cream)" }}>
                        {["Code", "Room", "Guest", "Email", "Phone", "Dates", "Guests", "Total", "Status", "Booked"].map((h) => (
                          <th key={h} style={{ padding: "14px 16px", textAlign: "left", fontWeight: 500, color: "var(--muted)", letterSpacing: "1px", textTransform: "uppercase", fontSize: "11px", whiteSpace: "nowrap" }}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {bookings.map((b, i) => (
                        <tr key={b.id} style={{ borderBottom: "1px solid var(--border)", background: i % 2 === 0 ? "white" : "var(--cream)" }}>
                          <td style={{ padding: "12px 16px", fontWeight: 600, color: "var(--gold)", letterSpacing: "1px" }}>{b.entryCode}</td>
                          <td style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>{b.room?.name}</td>
                          <td style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>{b.guestName}</td>
                          <td style={{ padding: "12px 16px" }}>{b.guestEmail}</td>
                          <td style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>{b.guestPhone}</td>
                          <td style={{ padding: "12px 16px", whiteSpace: "nowrap" }}>
                            {format(new Date(b.checkIn), "dd/MM/yy")} – {format(new Date(b.checkOut), "dd/MM/yy")}
                          </td>
                          <td style={{ padding: "12px 16px", textAlign: "center" }}>{b.guests}</td>
                          <td style={{ padding: "12px 16px", fontWeight: 600, color: "var(--gold)", whiteSpace: "nowrap" }}>€{b.totalCost.toFixed(2)}</td>
                          <td style={{ padding: "12px 16px" }}>
                            <span style={{ padding: "3px 10px", background: "#dcfce7", color: "#166534", fontSize: "11px", borderRadius: "2px" }}>
                              {b.status}
                            </span>
                          </td>
                          <td style={{ padding: "12px 16px", whiteSpace: "nowrap", color: "var(--muted)" }}>
                            {format(new Date(b.createdAt), "dd/MM/yyyy")}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      </section>
    </PageTransition>
  )
}
