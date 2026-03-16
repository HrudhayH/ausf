"use client"

import { useEffect, useRef } from "react"

interface SectionHeaderProps {
  badge?: string
  title: string
  description?: string
  centered?: boolean
  light?: boolean
}

export function SectionHeader({ badge, title, description, centered = true, light = false }: SectionHeaderProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add("visible"); observer.disconnect() } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={`${centered ? "text-center mx-auto" : ""} max-w-3xl mb-10 reveal-section`}>
      {badge && (
        <div className={`inline-flex items-center gap-2 mb-4 ${centered ? "justify-center" : ""}`}>
          <span className="w-5 h-[1.5px] bg-[#CB154E]" />
          <span className={`text-[11px] font-bold tracking-[0.18em] uppercase ${light ? "text-white/60" : "text-[#CB154E]"}`}>{badge}</span>
          <span className="w-5 h-[1.5px] bg-[#CB154E]" />
        </div>
      )}
      <h2 className={`text-3xl md:text-4xl font-bold leading-tight tracking-tight ${light ? "text-white" : "text-[#1a1a2e]"}`}>
        {title}
      </h2>
      {description && (
        <p className={`mt-4 text-[16px] leading-relaxed ${light ? "text-white/60" : "text-[#6B6B80]"}`}>
          {description}
        </p>
      )}
    </div>
  )
}
