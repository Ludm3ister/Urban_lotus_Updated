"use client"
import { createContext, useContext, useState, useEffect, ReactNode } from "react"
import { translations, type Lang, type Translations } from "@/lib/i18n"

interface LangCtx { lang: Lang; setLang: (l: Lang) => void; t: Translations }

const Ctx = createContext<LangCtx>({ lang: "en", setLang: () => {}, t: translations.en })

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en")

  useEffect(() => {
    const stored = localStorage.getItem("lang") as Lang | null
    if (stored === "en" || stored === "sq") setLangState(stored)
  }, [])

  const setLang = (l: Lang) => {
    setLangState(l)
    localStorage.setItem("lang", l)
  }

  return <Ctx.Provider value={{ lang, setLang, t: translations[lang] }}>{children}</Ctx.Provider>
}

export const useLang = () => useContext(Ctx)
