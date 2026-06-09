"use client"
import { useState } from "react"
import { signIn } from "next-auth/react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import PageTransition from "@/components/PageTransition"
import toast from "react-hot-toast"
import { Eye, EyeOff } from "lucide-react"

export default function SignupPage() {
  const router = useRouter()
  const [form, setForm] = useState({ name: "", email: "", password: "", confirm: "" })
  const [showPass, setShowPass] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (form.password !== form.confirm) {
      toast.error("Passwords do not match.")
      return
    }
    setLoading(true)
    try {
      const res = await fetch("/api/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: form.name, email: form.email, password: form.password })
      })
      const data = await res.json()
      if (!res.ok) {
        toast.error(data.error || "Signup failed.")
        return
      }
      // Auto sign in
      await signIn("credentials", { email: form.email, password: form.password, redirect: false })
      toast.success("Account created! Welcome to Urban Lotus.")
      router.push("/")
    } catch {
      toast.error("Something went wrong.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <PageTransition>
      <div className="min-h-screen grid grid-cols-1 md:grid-cols-2" style={{ paddingTop: "72px" }}>
        <div className="relative hidden md:block">
          <Image src="/room1-bedroom.jpg" alt="Sign up" fill className="object-cover" />
          <div className="absolute inset-0" style={{ background: "rgba(26,26,26,0.45)" }} />
          <div className="absolute bottom-12 left-12">
            <div style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "36px", color: "white", fontWeight: 300 }}>
              Create Your<br /><em>Account</em>
            </div>
            <div style={{ width: "40px", height: "2px", background: "var(--gold)", margin: "16px 0" }} />
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "rgba(255,255,255,0.7)" }}>
              Track your bookings and access exclusive features
            </p>
          </div>
        </div>

        <div className="flex items-center justify-center px-8 py-12" style={{ background: "var(--cream)" }}>
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "4px", textTransform: "uppercase", color: "var(--gold)", marginBottom: "12px" }}>
              Join Us
            </p>
            <h1 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: "40px", fontWeight: 400, marginBottom: "8px" }}>
              Create Account
            </h1>
            <div className="divider divider-left" style={{ margin: "16px 0 32px" }} />

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Full Name</label>
                <input className="input-field" placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Email</label>
                <input type="email" className="input-field" placeholder="your@email.com" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required />
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Password</label>
                <div className="relative">
                  <input type={showPass ? "text" : "password"} className="input-field" placeholder="Min. 8 characters" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={8} />
                  <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "var(--muted)" }}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <div>
                <label style={{ fontFamily: "'Jost', sans-serif", fontSize: "11px", letterSpacing: "2px", textTransform: "uppercase", color: "var(--muted)", display: "block", marginBottom: "6px" }}>Confirm Password</label>
                <input type="password" className="input-field" placeholder="Repeat password" value={form.confirm} onChange={(e) => setForm({ ...form, confirm: e.target.value })} required />
              </div>
              <button type="submit" disabled={loading} className="btn-gold w-full" style={{ marginTop: "8px" }}>
                {loading ? "Creating account..." : "Create Account"}
              </button>
            </form>

            <p style={{ fontFamily: "'Jost', sans-serif", fontSize: "14px", color: "var(--muted)", marginTop: "24px", textAlign: "center" }}>
              Already have an account?{" "}
              <Link href="/login" style={{ color: "var(--gold)" }}>Sign in</Link>
            </p>
          </div>
        </div>
      </div>
    </PageTransition>
  )
}
