"use client"

import { useEffect, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, ArrowUpRight } from "lucide-react"

function Counter({ end, suffix = "" }: { end: number; suffix?: string }) {
  const [n, setN] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const ran = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !ran.current) {
        ran.current = true
        const dur = 1400
        const steps = 50
        const inc = end / steps
        let cur = 0
        const t = setInterval(() => {
          cur += inc
          if (cur >= end) { setN(end); clearInterval(t) }
          else setN(Math.floor(cur))
        }, dur / steps)
      }
    }, { threshold: 0.5 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [end])

  return <span ref={ref} className="counter-value">{n.toLocaleString()}{suffix}</span>
}

export function Hero() {
  return (
    <section className="relative min-h-[88vh] flex flex-col bg-[#0D0D0D] overflow-hidden">
      {/* ── Background noise texture ── */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        backgroundRepeat: "repeat",
        backgroundSize: "128px 128px",
      }} />

      {/* ── Accent glow ── */}
      <div className="absolute top-[-120px] right-[-80px] w-[600px] h-[600px] rounded-full bg-[#CB154E]/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-80px] left-[30%] w-[400px] h-[400px] rounded-full bg-[#3B3969]/20 blur-[100px] pointer-events-none" />

      {/* ── Main layout ── */}
      <div className="relative z-10 flex-1 mx-auto max-w-7xl w-full px-6 lg:px-8 flex flex-col justify-center py-16 md:py-20">
        <div className="grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-20 items-center">

          {/* LEFT — Main content */}
          <div className="max-w-3xl">
            {/* Label */}
            <div className="flex items-center gap-3 mb-8">
              <span className="h-px w-8 bg-[#CB154E]" />
              <span className="text-[11px] font-bold tracking-[0.2em] text-[#CB154E] uppercase">
                Nationally Recognised Training
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-[clamp(2.6rem,6vw,5rem)] font-black text-white leading-[1.04] tracking-tight mb-6">
              First Aid Training<br />
              <span className="text-[#CB154E]">That Saves Lives.</span>
            </h1>

            <p className="text-[17px] text-white/50 leading-relaxed max-w-lg mb-10">
              Hands-on, accredited CPR and first aid training delivered on-site to workplaces, schools
              and community organisations — anywhere in Australia.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 mb-14">
              <Link href="/book-training" className="btn-cta">
                Book Training <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-2 h-[52px] px-7 border border-white/20 text-white text-[14px] font-bold rounded-md hover:bg-white/[0.06] transition-colors"
              >
                Explore Services <ArrowUpRight className="w-4 h-4 opacity-60" />
              </Link>
            </div>

            {/* Ticker */}
            <div className="flex items-center gap-6 flex-wrap">
              {[
                { val: 10000, suf: "+", label: "Participants trained" },
                { val: 500,   suf: "+", label: "Organisations served" },
                { val: 15,    suf: "+", label: "Years experience" },
              ].map(({ val, suf, label }) => (
                <div key={label} className="flex items-baseline gap-1.5">
                  <span className="text-2xl font-black text-white">
                    <Counter end={val} suffix={suf} />
                  </span>
                  <span className="text-[12px] text-white/35 font-medium">{label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT — Feature card stack */}
          <div className="hidden lg:flex flex-col gap-3 w-64 flex-shrink-0">
            {/* Card 1 — accent */}
            <div className="bg-[#CB154E] rounded-xl p-5">
              <p className="text-[11px] font-bold text-white/60 uppercase tracking-[0.14em] mb-1">Survival rate</p>
              <p className="text-4xl font-black text-white leading-none mb-1">70<span className="text-2xl">%</span></p>
              <p className="text-[12px] text-white/70">with CPR + AED within 3–5 min</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-5">
              <p className="text-[11px] font-bold text-white/40 uppercase tracking-[0.14em] mb-1">Cardiac arrests/year</p>
              <p className="text-4xl font-black text-white leading-none mb-1">32,000<span className="text-lg text-white/50">+</span></p>
              <p className="text-[12px] text-white/40">in Australia</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white/[0.05] border border-white/[0.08] rounded-xl p-5">
              <p className="text-[11px] font-bold text-white/40 uppercase tracking-[0.14em] mb-1">Happen at home</p>
              <p className="text-4xl font-black text-white leading-none mb-1">80<span className="text-2xl text-white/50">%</span></p>
              <p className="text-[12px] text-white/40">Be prepared for the people you love</p>
            </div>

            {/* RTO badge */}
            <div className="mt-1 flex items-center gap-2.5 px-4 py-3 rounded-xl border border-white/[0.08] bg-white/[0.03]">
              <div className="w-8 h-8 rounded-md bg-[#3B3969] flex items-center justify-center flex-shrink-0">
                <span className="text-[10px] font-black text-white">RTO</span>
              </div>
              <div>
                <p className="text-[11px] text-white/50 font-medium leading-none mb-0.5">Healthcorp Partner</p>
                <p className="text-[13px] text-white font-bold leading-none">RTO 91222</p>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ── Bottom marquee strip ── */}
      <div className="relative z-10 border-t border-white/[0.07] overflow-hidden">
        <div className="marquee-track py-3 gap-0">
          {Array.from({ length: 6 }).map((_, i) => (
            <span key={i} className="flex items-center gap-6 px-6 text-[11px] font-bold text-white/25 uppercase tracking-[0.18em] whitespace-nowrap flex-shrink-0">
              <span className="text-[#CB154E]">✦</span> CPR Training
              <span className="text-[#CB154E]">✦</span> First Aid
              <span className="text-[#CB154E]">✦</span> Event Medics
              <span className="text-[#CB154E]">✦</span> Anaphylaxis Management
              <span className="text-[#CB154E]">✦</span> Workplace Safety
              <span className="text-[#CB154E]">✦</span> Drug & Alcohol Testing
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
