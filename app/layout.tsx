import type { Metadata } from "next"
import "./globals.css"
import { Toaster } from "react-hot-toast"
import Navbar from "@/components/Navbar"
import Footer from "@/components/Footer"
import SessionWrapper from "@/components/SessionWrapper"
import { LanguageProvider } from "@/components/LanguageProvider"

export const metadata: Metadata = {
  title: "Urban Lotus Apartments — Tirana",
  description: "Luxury boutique apartments in the heart of Tirana.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <LanguageProvider>
          <SessionWrapper>
            <Navbar />
            <main>{children}</main>
            <Footer />
            <Toaster position="top-right" toastOptions={{ style: { fontFamily: "'Jost', sans-serif", fontSize: "14px" } }} />
          </SessionWrapper>
        </LanguageProvider>
      </body>
    </html>
  )
}
