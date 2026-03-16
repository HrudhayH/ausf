"use client"

import { useState } from "react"
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react"
import { SectionHeader } from "@/components/section-header"

const testimonials = [
  { content: "The First Aid Network training was outstanding. Our staff now feel confident and prepared to handle emergencies in our childcare centre. The trainer made complex concepts easy to understand and the hands-on practice was invaluable.", author: "Sarah Mitchell", role: "Centre Director", organisation: "Little Stars Early Learning", rating: 5 },
  { content: "Participants consistently report that our training programs are practical, engaging and highly valuable in real-life situations. The scenario-based learning approach really helps cement the knowledge.", author: "James Thompson", role: "WHS Manager", organisation: "BuildRight Construction", rating: 5 },
  { content: "Our experienced trainers provide clear instruction and hands-on guidance, helping participants build confidence during emergencies. We've had nothing but positive feedback from every session.", author: "Emma Chen", role: "HR Director", organisation: "Horizon Healthcare", rating: 5 },
  { content: "Organisations appreciate our flexible delivery options and customised training programs. The team worked with us to deliver training at our regional sites, which made compliance much easier to achieve.", author: "Michael Roberts", role: "Operations Manager", organisation: "Regional Mining Co", rating: 4 },
]

export function TestimonialsSection() {
  const [active, setActive] = useState(0)
  const prev = () => setActive(i => (i === 0 ? testimonials.length - 1 : i - 1))
  const next = () => setActive(i => (i === testimonials.length - 1 ? 0 : i + 1))
  const t = testimonials[active]

  return (
    <section className="py-14 md:py-16 bg-[#0f0e1e] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-[#3B3969]/20 blur-[80px] rounded-full" />
      </div>
      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="Testimonials"
          title="What Our Clients Say"
          description="Hear from organisations and individuals who have completed our training programs."
          light
        />

        <div className="grid lg:grid-cols-5 gap-6 items-stretch">
          {/* Left: selector */}
          <div className="lg:col-span-2 flex flex-col gap-2">
            {testimonials.map((t, i) => (
              <button
                key={t.author}
                onClick={() => setActive(i)}
                className={`group flex items-center gap-3.5 p-4 rounded-xl text-left transition-all duration-200 ${
                  i === active
                    ? "bg-[#CB154E]"
                    : "bg-white/[0.04] border border-white/[0.07] hover:bg-white/[0.07]"
                }`}
              >
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-base flex-shrink-0 ${i === active ? "bg-white/20 text-white" : "bg-white/[0.07] text-white/60"}`}>
                  {t.author.charAt(0)}
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`font-semibold text-sm truncate ${i === active ? "text-white" : "text-white/70"}`}>{t.author}</p>
                  <p className={`text-xs mt-0.5 truncate ${i === active ? "text-white/70" : "text-white/35"}`}>{t.role} · {t.organisation}</p>
                </div>
                <div className="flex gap-0.5 flex-shrink-0">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-2.5 h-2.5 ${j < t.rating ? "fill-[#FBBF24] text-[#FBBF24]" : "fill-white/10 text-white/10"}`} />
                  ))}
                </div>
              </button>
            ))}
          </div>

          {/* Right: active testimonial */}
          <div className="lg:col-span-3 bg-white/[0.03] border border-white/[0.07] rounded-2xl p-8 md:p-10 flex flex-col justify-between">
            <div>
              <Quote className="w-8 h-8 text-[#CB154E] fill-[#CB154E] mb-6 opacity-80" />
              <p key={active} className="text-white text-lg md:text-xl leading-relaxed font-medium animate-fade-up">
                &ldquo;{t.content}&rdquo;
              </p>
            </div>
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/[0.08]">
              <div>
                <p className="font-bold text-white">{t.author}</p>
                <p className="text-sm text-white/50 mt-0.5">{t.role} · {t.organisation}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={prev} className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/60 hover:bg-[#CB154E] hover:text-white transition-all duration-200">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={next} className="w-9 h-9 rounded-lg bg-white/[0.06] flex items-center justify-center text-white/60 hover:bg-[#CB154E] hover:text-white transition-all duration-200">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
