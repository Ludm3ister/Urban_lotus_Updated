"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import PageTransition from "@/components/PageTransition"
import toast from "react-hot-toast"
import { Eye, EyeOff } from "lucide-react"

export default function LoginPage() {
  const router = useRouter()
  const [form, setForm] = useState({ email: "", password: "" })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    const res = await signIn("credentials", {
      email: form.email,
      password: form.password,
      redirect: false
    })
    setLoading(false)
    if (res?.ok) {
      toast.success("Welcome back!")
      router.push("/")
      router.refresh()
    } else {
      toast.error("Invalid email or password.")
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2" style={{ paddingTop: "72px" }}>
        {/* Image side */}
        <div className="relative hidden md:block">
          <Image src="/room2-bedroom-1.jpg" alt="Login" fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.45)" }} />
          <div className="absolute bottom-12 left-12">
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", color: "white", fontWeight: 300 }}>
              Urban Lotus<br /><em>Apartments</em>
            </div>
            <div style={{ width: "40px", height: "2px", background: "var(--gold)", margin: "16px 0" }} />
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
              Sign in to manage your bookings
            </p>
          </div>
        </div>

        {/* Form side */}
        <div className="flex items-center justify-center px-8 py-12" style={{ background: "var(--cream)" }}>
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>
              Welcome Back
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 400, marginBottom: "8px" }}>
              Sign In
            </h1>
            <div className="divider divider-left" style={{ margin: "16px 0 32px" }} />

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Email</label>
                <input type="email" className="input-field" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Password</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} className="input-field" placeholder="••••••••" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted)" }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full" style={{ marginTop: "8px" }}>
                {loading ? "Signing in..." : "Sign In"}
              </button>
            </form>

            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)", marginTop: "24px", textAlign: "center" }}>
              {"Don't have an account?"}{" "}
              <Link href="/signup" style={{ color: "var(--gold)" }}>Create one</Link>
            </p>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "13px", color: "var(--muted)", marginTop: "12px", textAlign: "center" }}>
              <Link href="/rooms" style={{ color: "var(--muted)", textDecoration: "underline" }}>Continue as guest →</Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
