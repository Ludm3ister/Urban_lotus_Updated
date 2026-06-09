"use client"
import { useEffect, useRef } from "react"

export default function PageTransition({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (ref.current) {
      ref.current.classList.add("page-enter")
      const t = setTimeout(() => {
        ref.current?.classList.remove("page-enter")
      }, 600)
      return () => clearTimeout(t)
    }
  }, [])

  return (
    <div ref={ref} style={{ minHeight: "100vh" }}>
      {children}
    </div>
  )
}
