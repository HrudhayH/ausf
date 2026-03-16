"use client"

import { useState, useEffect, useRef } from "react"
import Link from "next/link"
import Image from "next/image"
import { Menu, X, ChevronDown, ArrowRight, Phone } from "lucide-react"
import logo from "@/public/images/logo.png"

const services = [
  { name: "HLTAID009 – Provide CPR",                  href: "/services/cpr-training" },
  { name: "HLTAID011 – Provide First Aid",             href: "/services/provide-first-aid" },
  { name: "HLTAID012 – First Aid in Education & Care", href: "/services/first-aid-education-care" },
  { name: "Anaphylaxis & Asthma Management",           href: "/services/anaphylaxis-asthma-training" },
  { name: "RAMOAP Training for NSW Teachers",          href: "/services/ramoap-training" },
  { name: "Community Clinical Awareness",              href: "/services/community-clinical-awareness" },
  { name: "Drug and Alcohol Testing",                  href: "/services/drug-alcohol-testing" },
  { name: "Event Medics & On-Site Support",            href: "/services/event-medics" },
  { name: "Custom & Tailored Training",                href: "/services/custom-training" },
]

const nav = [
  { label: "Home",       href: "/",          sub: null },
  { label: "Services",   href: "/services",  sub: services },
  { label: "Events",     href: "/events",    sub: null },
  { label: "Statistics", href: "/statistics",sub: null },
  { label: "About",      href: "/about",     sub: null },
  { label: "Contact",    href: "/contact",   sub: null },
]

export function Navbar() {
  const [open, setOpen]       = useState(false)
  const [drop, setDrop]       = useState(false)
  const [mobSub, setMobSub]   = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const dropRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  useEffect(() => {
    const outside = (e: MouseEvent) => {
      if (dropRef.current && !dropRef.current.contains(e.target as Node)) setDrop(false)
    }
    document.addEventListener("mousedown", outside)
    return () => document.removeEventListener("mousedown", outside)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white/96 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.06)]"
            : "bg-white/96 backdrop-blur-xl shadow-[0_1px_0_rgba(0,0,0,0.06)]"
        }`}
      >
        {/* Top strip */}
        <div className="hidden lg:flex items-center justify-between bg-[#0D0D0D] px-8 py-1.5 text-[11px] text-white/50">
          <span className="tracking-wide">Nationally recognised training — Healthcorp RTO 91222</span>
          <a href="tel:1300FIRSTAID" className="flex items-center gap-1.5 text-white/70 hover:text-white transition-colors font-semibold">
            <Phone className="w-3 h-3" /> 1300 FIRST AID
          </a>
        </div>

        <nav className="mx-auto max-w-7xl flex h-16 items-center justify-between px-6 lg:px-8">
          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <Image src={logo} alt="First Aid Network Australia" className="h-9 w-auto" width={160} height={36} priority />
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-0.5">
            {nav.map((item) => (
              <li key={item.label} className="relative" ref={item.sub ? dropRef : undefined}>
                {item.sub ? (
                  <button
                    onClick={() => setDrop(p => !p)}
                    className={`flex items-center gap-1 px-3.5 py-2 text-[13px] font-semibold rounded-md transition-colors ${
                      drop ? "text-[#CB154E]" : "text-[#0D0D0D]/70 hover:text-[#0D0D0D]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${drop ? "rotate-180" : ""}`} />
                  </button>
                ) : (
                  <Link
                    href={item.href}
                    className="block px-3.5 py-2 text-[13px] font-semibold text-[#0D0D0D]/70 hover:text-[#0D0D0D] rounded-md transition-colors"
                  >
                    {item.label}
                  </Link>
                )}

                {/* Dropdown */}
                {item.sub && drop && (
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-2 z-50">
                    <div className="bg-white border border-[#E2DFD8] rounded-xl shadow-[0_16px_48px_-8px_rgba(0,0,0,0.16)] p-2 w-[480px]">
                      <div className="grid grid-cols-2 gap-0.5">
                        {services.map((s) => (
                          <Link
                            key={s.name}
                            href={s.href}
                            onClick={() => setDrop(false)}
                            className="flex items-start gap-2.5 px-3.5 py-3 rounded-lg text-[13px] font-medium text-[#0D0D0D]/70 hover:text-[#0D0D0D] hover:bg-[#F4F2EF] transition-colors leading-snug"
                          >
                            <span className="mt-[5px] w-1.5 h-1.5 rounded-full bg-[#CB154E] flex-shrink-0" />
                            {s.name}
                          </Link>
                        ))}
                      </div>
                      <div className="mt-1.5 pt-1.5 border-t border-[#E2DFD8]">
                        <Link
                          href="/services"
                          onClick={() => setDrop(false)}
                          className="flex items-center justify-between px-3.5 py-2.5 rounded-lg text-[13px] font-bold text-[#CB154E] hover:bg-[#CB154E]/5 transition-colors"
                        >
                          View all services <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </li>
            ))}
          </ul>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/book-training"
              className="flex items-center gap-2 h-9 px-5 bg-[#CB154E] text-white text-[13px] font-bold rounded-md hover:bg-[#a81040] transition-colors shadow-[0_2px_12px_rgba(203,21,78,0.3)]"
            >
              Book Training <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(true)}
            className="lg:hidden flex items-center justify-center w-9 h-9 rounded-md text-[#0D0D0D] hover:bg-[#F4F2EF] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </nav>
      </header>

      {/* Spacer for fixed header */}
      <div className="h-[calc(64px+28px)] lg:h-[calc(64px+28px)]" />

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 right-0 w-[min(100vw,360px)] bg-white flex flex-col shadow-2xl">
            {/* Header */}
            <div className="flex items-center justify-between h-16 px-5 border-b border-[#E2DFD8]">
              <Image src={logo} alt="First Aid Network Australia" className="h-8 w-auto" width={140} height={32} />
              <button onClick={() => setOpen(false)} className="w-8 h-8 flex items-center justify-center rounded-md hover:bg-[#F4F2EF] transition-colors">
                <X className="w-4.5 h-4.5 text-[#0D0D0D]" />
              </button>
            </div>

            {/* Links */}
            <div className="flex-1 overflow-y-auto py-4 px-3 space-y-0.5">
              {nav.map((item) => (
                <div key={item.label}>
                  {item.sub ? (
                    <>
                      <button
                        onClick={() => setMobSub(p => !p)}
                        className="w-full flex items-center justify-between px-4 py-3 text-[15px] font-semibold text-[#0D0D0D] rounded-lg hover:bg-[#F4F2EF] transition-colors"
                      >
                        {item.label}
                        <ChevronDown className={`w-4 h-4 text-[#8A8A9A] transition-transform duration-200 ${mobSub ? "rotate-180 text-[#CB154E]" : ""}`} />
                      </button>
                      {mobSub && (
                        <div className="ml-4 mt-0.5 space-y-0.5">
                          {services.map((s) => (
                            <Link
                              key={s.name}
                              href={s.href}
                              onClick={() => setOpen(false)}
                              className="flex items-center gap-2 px-4 py-2.5 text-[13px] font-medium text-[#0D0D0D]/60 hover:text-[#0D0D0D] hover:bg-[#F4F2EF] rounded-lg transition-colors"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-[#CB154E]" /> {s.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className="block px-4 py-3 text-[15px] font-semibold text-[#0D0D0D] rounded-lg hover:bg-[#F4F2EF] transition-colors"
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Footer CTAs */}
            <div className="p-4 border-t border-[#E2DFD8] space-y-2">
              <Link
                href="/book-training"
                onClick={() => setOpen(false)}
                className="flex items-center justify-center gap-2 w-full h-12 bg-[#CB154E] text-white text-[14px] font-bold rounded-lg hover:bg-[#a81040] transition-colors"
              >
                Book Training <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:1300FIRSTAID" className="flex items-center justify-center gap-2 w-full h-12 border-2 border-[#E2DFD8] text-[#0D0D0D] text-[14px] font-bold rounded-lg hover:border-[#0D0D0D] transition-colors">
                <Phone className="w-4 h-4" /> 1300 FIRST AID
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
