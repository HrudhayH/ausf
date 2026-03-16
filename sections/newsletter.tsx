"use client"

import { useState } from "react"
import { CheckCircle2, ArrowRight } from "lucide-react"

export function NewsletterSection() {
  const [email, setEmail] = useState("")
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return
    setLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setLoading(false)
    setSubmitted(true)
  }

  return (
    <section className="py-14 md:py-16 bg-[#0f0e1e] relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{ backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1px, transparent 0)", backgroundSize: "28px 28px" }}
      />
      {/* Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-[#CB154E]/10 blur-[80px] pointer-events-none" />

      <div className="relative z-10 mx-auto max-w-2xl px-6 lg:px-8 text-center">
        {submitted ? (
          <div className="flex flex-col items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/20 flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-400" />
            </div>
            <h3 className="text-xl font-bold text-white">Thank you for subscribing!</h3>
            <p className="text-white/50 text-[14px]">We&apos;ll keep you updated with the latest news and training opportunities.</p>
          </div>
        ) : (
          <>
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#CB154E] uppercase mb-4">Stay Informed</p>
            <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-4">
              Stay Updated with First Aid Training and Safety Tips
            </h2>
            <p className="text-white/50 text-[14.5px] leading-relaxed mb-8">
              Subscribe to receive updates about upcoming training programs, safety resources, and community events.
            </p>
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                className="flex-1 bg-white/[0.06] border border-white/[0.1] rounded-xl px-4 py-3.5 text-white placeholder:text-white/30 text-[14px] focus:outline-none focus:border-[#CB154E]/60 focus:bg-white/[0.08] transition-all"
              />
              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center justify-center gap-2 bg-[#CB154E] text-white text-[13.5px] font-semibold px-6 py-3.5 rounded-xl hover:bg-[#a81040] transition-colors disabled:opacity-60 whitespace-nowrap shadow-[0_4px_16px_rgba(203,21,78,0.3)]"
              >
                {loading ? "Subscribing…" : <><span>Subscribe</span><ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          </>
        )}
      </div>
    </section>
  )
}
