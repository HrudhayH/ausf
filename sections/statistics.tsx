"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

function Counter({ end, suffix = "", prefix = "" }: { end: number; suffix?: string; prefix?: string }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const ran = useRef(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true
        const dur = 1600; const steps = 55; const inc = end / steps; let cur = 0
        const t = setInterval(() => {
          cur += inc
          if (cur >= end) { setN(end); clearInterval(t) } else setN(Math.floor(cur))
        }, dur / steps)
      }
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [end])
  return <span ref={ref} className="counter-value">{prefix}{n.toLocaleString()}{suffix}</span>
}

const facts = [
  {
    stat: 32000, suffix: "+", label: "Cardiac arrests in Australia every year",
    note: "One of the highest rates in the developed world — mostly without warning.",
    accent: true,
  },
  {
    stat: 10, suffix: "%", label: "Current out-of-hospital cardiac arrest survival rate",
    note: "Because trained bystanders rarely reach victims in time.",
    accent: false,
  },
  {
    stat: 80, suffix: "%", label: "Happen at home, not in hospitals",
    note: "The first responder is usually a family member — not a paramedic.",
    accent: false,
  },
  {
    stat: 70, suffix: "%", label: "Survival rate possible with early CPR + AED",
    note: "When defibrillated within 3–5 minutes of collapse.",
    accent: true,
  },
]

export function StatisticsSection() {
  return (
    <section className="bg-[#F4F2EF] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="overline mb-4">Why It Matters</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0D0D0D] leading-tight tracking-tight">
              The statistics behind<br />first aid training.
            </h2>
          </div>
          <p className="text-[14.5px] text-[#0D0D0D]/50 leading-relaxed max-w-sm">
            Every number here is a real person. Understanding the scale of the problem
            is the first step to changing it.
          </p>
        </div>

        {/* Stat cards — horizontal scroll on mobile */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {facts.map(({ stat, suffix, label, note, accent }) => (
            <div
              key={label}
              className={`relative rounded-xl p-6 flex flex-col gap-4 overflow-hidden ${
                accent
                  ? "bg-[#0D0D0D] text-white"
                  : "bg-white border border-[#E2DFD8]"
              }`}
            >
              {/* Watermark number */}
              <span
                className={`absolute -bottom-3 -right-1 text-[80px] font-black leading-none select-none pointer-events-none ${
                  accent ? "text-white/[0.04]" : "text-[#0D0D0D]/[0.04]"
                }`}
              >
                {stat.toLocaleString()}
              </span>

              {accent && <div className="w-6 h-0.5 bg-[#CB154E]" />}
              {!accent && <div className="w-6 h-0.5 bg-[#3B3969]/30" />}

              <p className={`text-5xl font-black leading-none tracking-tight ${accent ? "text-white" : "text-[#0D0D0D]"}`}>
                <Counter end={stat} suffix={suffix} />
              </p>
              <div>
                <p className={`text-[14px] font-bold leading-snug mb-1.5 ${accent ? "text-white" : "text-[#0D0D0D]"}`}>
                  {label}
                </p>
                <p className={`text-[12.5px] leading-relaxed ${accent ? "text-white/45" : "text-[#0D0D0D]/45"}`}>
                  {note}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-5 rounded-xl bg-[#0D0D0D]">
          <p className="text-[14px] text-white/60 font-medium">
            Don't wait. Being trained in CPR could save someone you love.
          </p>
          <Link
            href="/statistics"
            className="flex items-center gap-2 text-[13px] font-bold text-[#CB154E] hover:text-white transition-colors whitespace-nowrap"
          >
            See full statistics <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

      </div>
    </section>
  )
}
