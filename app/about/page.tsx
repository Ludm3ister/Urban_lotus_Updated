import Image from "next/image"
import PageTransition from "@/components/PageTransition"
import { FACILITIES, REVIEWS } from "@/lib/rooms"
import { CheckCircle } from "lucide-react"

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative h-80 flex items-end pb-12 overflow-hidden" style={{ paddingTop: "80px" }}>
        <div className="absolute inset-0">
          <Image src="/room-balcony-2.jpg" alt="About" fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.6)" }} />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-6 w-full">
          <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold-light)", marginBottom: "8px" }}>
            Our Story
          </p>
          <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(40px,6vw,68px)", fontWeight: 300, color: "white" }}>
            About Us
          </h1>
        </div>
      </section>

      {/* Story section */}
      <section className="py-24 px-6" style={{ background: "var(--cream)" }}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "16px" }}>
              Who We Are
            </p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,4vw,46px)", fontWeight: 400, marginBottom: "16px", lineHeight: 1.2 }}>
              A Sanctuary of<br /><em>Contemporary Elegance</em>
            </h2>
            <div className="divider divider-left" style={{ margin: "16px 0" }} />
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.9, marginBottom: "16px" }}>
              Urban Lotus Apartments was born from a passion for refined living and heartfelt hospitality. Nestled in the energetic heart of Tirana, Albania, we offer an intimate alternative to conventional hotels — a place where guests feel truly at home, surrounded by thoughtful design and every modern comfort.
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.9, marginBottom: "16px" }}>
              Each apartment has been curated with an eye for detail: marble-tiled bathrooms, teal-accent kitchens fitted with premium appliances, luxurious extra-large beds dressed in crisp white linen, and private balconies with sweeping city views. We believe that where you stay shapes how you experience a city.
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "15px", color: "var(--muted)", lineHeight: 1.9 }}>
              Our mission is simple — to provide every guest with an exceptional, stress-free experience from the moment they book to the moment they check out. With a flawless 10/10 guest score across cleanliness, comfort, facilities and location, our reputation speaks for itself.
            </p>
          </div>
          <div className="relative">
            <div className="relative h-96 overflow-hidden">
              <Image src="/room2-bedroom-1.jpg" alt="Room" fill className="object-cover" />
            </div>
            <div className="absolute -bottom-6 -left-6 w-48 h-36 overflow-hidden border-4 border-white shadow-xl hidden md:block">
              <Image src="/room-bathroom-2.jpg" alt="Bathroom" fill className="object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section style={{ background: "white" }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>Our Commitment</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,4vw,46px)", fontWeight: 400 }}>What Sets Us Apart</h2>
            <div className="divider" style={{ margin: "16px auto" }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Impeccable Cleanliness", desc: "Every surface is professionally cleaned and prepared to the highest standards before each guest arrival. We score a perfect 10 for cleanliness.", img: "/room-bathroom-1.jpg" },
              { title: "Prime Location", desc: "Located in the vibrant centre of Tirana, steps from the city's best restaurants, cafes, cultural sites, and entertainment venues.", img: "/room-balcony-2.jpg" },
              { title: "Personal Touch", desc: "Unlike large hotels, we treat every guest as an individual. Our team speaks English and is always available to assist with anything you need.", img: "/room2-living.jpg" },
            ].map((val) => (
              <div key={val.title} className="group">
                <div className="relative h-52 overflow-hidden mb-6">
                  <Image src={val.img} alt={val.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "24px", fontWeight: 500, marginBottom: "12px" }}>{val.title}</h3>
                <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)", lineHeight: 1.8 }}>{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section style={{ background: "var(--cream)" }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>Guest Feedback</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,4vw,46px)", fontWeight: 400 }}>What Our Guests Say</h2>
            <div className="divider" style={{ margin: "16px auto" }} />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {[
              { text: "Absolutely stunning apartment! The balcony view is incredible, the kitchen is fully equipped, and the bathroom is spotless. Will definitely come back.", author: "Maria S.", country: "Italy" },
              { text: "Best accommodation I've found in Tirana. The bed is so comfortable, the location is perfect, and the host is incredibly helpful. A true gem.", author: "James T.", country: "UK" },
              { text: "Everything was exactly as described — clean, modern, and beautifully designed. The entry code system made check-in completely seamless.", author: "Anna K.", country: "Germany" },
              { text: "The city view from the balcony at sunset is something else. The apartment has a very homely feel despite its modern design. Highly recommended!", author: "Luca R.", country: "France" },
            ].map((review) => (
              <div key={review.author} className="bg-white p-8 border border-[var(--border)]">
                <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "18px", lineHeight: 1.7, color: "var(--text)", marginBottom: "20px", fontStyle: "italic" }}>
                  &ldquo;{review.text}&rdquo;
                </p>
                <div className="flex items-center gap-3">
                  <div style={{ width: "36px", height: "36px", background: "var(--gold)", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "white", fontFamily: "'Cormorant Garamond', serif", fontSize: "16px", fontWeight: 600 }}>
                    {review.author[0]}
                  </div>
                  <div>
                    <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", fontWeight: 500 }}>{review.author}</div>
                    <div style={{ fontFamily: "'Jost', sans-serif", fontSize: "12px", color: "var(--muted)" }}>{review.country}</div>
                  </div>
                  <div className="ml-auto" style={{ background: "var(--gold)", color: "white", padding: "4px 10px", fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 600, borderRadius: "4px" }}>
                    10 / 10
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Score breakdown */}
          <div style={{ background: "white", border: "1px solid var(--border)", padding: "32px" }}>
            <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "26px", marginBottom: "24px", textAlign: "center" }}>
              Overall Score: <span style={{ color: "var(--gold)" }}>10 — Exceptional</span>
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
              {REVIEWS.categories.map((cat) => (
                <div key={cat.name}>
                  <div className="flex justify-between mb-2">
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px" }}>{cat.name}</span>
                    <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", fontWeight: 600, color: "var(--gold)" }}>{cat.score}</span>
                  </div>
                  <div style={{ height: "4px", background: "var(--border)", borderRadius: "2px", overflow: "hidden" }}>
                    <div style={{ height: "100%", width: `${cat.score * 10}%`, background: "var(--gold)", borderRadius: "2px", transition: "width 0.6s ease" }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Full facilities list */}
      <section style={{ background: "white" }} className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>Everything Included</p>
            <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "clamp(32px,4vw,46px)", fontWeight: 400 }}>Full Facilities List</h2>
            <div className="divider" style={{ margin: "16px auto" }} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {FACILITIES.map((group) => (
              <div key={group.category}>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "20px", fontWeight: 500, color: "var(--gold)", marginBottom: "12px", borderBottom: "1px solid var(--border)", paddingBottom: "8px" }}>
                  {group.category}
                </h3>
                <ul className="flex flex-col gap-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-center gap-2">
                      <CheckCircle size={14} style={{ color: "var(--gold)", flexShrink: 0 }} />
                      <span style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)" }}>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
