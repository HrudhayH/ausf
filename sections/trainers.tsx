"use client"

import Image from "next/image"
import { SectionHeader } from "@/components/section-header"
import { Award, Users, Clock, CheckCircle2 } from "lucide-react"

const trainers = [
  {
    name: "David Mercer",
    role: "Lead Trainer & Paramedic",
    image: "/images/trainer-1.png",
  },
  {
    name: "Sarah Williams",
    role: "Registered Nurse & Trainer",
    image: "/images/trainer-2.png",
  },
  {
    name: "Mark Thompson",
    role: "Workplace Safety Specialist",
    image: "/images/trainer-3.png",
  },
]

const highlights = [
  { Icon: Award,        text: "All trainers hold current industry qualifications and certifications" },
  { Icon: Clock,        text: "15+ years average industry experience per trainer" },
  { Icon: Users,        text: "Trained 10,000+ participants across Australia" },
  { Icon: CheckCircle2, text: "Real-world emergency response backgrounds" },
]

const stats = [
  { value: "15+", label: "Years Experience" },
  { value: "10k+", label: "Participants" },
  { value: "98%",  label: "Satisfaction" },
]

export function TrainersSection() {
  return (
    <section className="py-14 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          {/* Left – photo grid */}
          <div className="grid grid-cols-2 gap-3">
            {/* Large first card */}
            <div className="col-span-2 relative aspect-[16/9] rounded-2xl overflow-hidden">
              <Image src={trainers[0].image} alt={trainers[0].name} fill className="object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e1e]/80 via-[#0f0e1e]/10 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5">
                <p className="text-white font-bold text-[15px]">{trainers[0].name}</p>
                <p className="text-[#CB154E] text-[12px] font-semibold mt-0.5">{trainers[0].role}</p>
              </div>
            </div>
            {/* Two smaller cards */}
            {trainers.slice(1).map((t) => (
              <div key={t.name} className="relative aspect-square rounded-2xl overflow-hidden">
                <Image src={t.image} alt={t.name} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f0e1e]/80 via-[#0f0e1e]/10 to-transparent" />
                <div className="absolute bottom-0 left-0 p-4">
                  <p className="text-white font-bold text-[13.5px]">{t.name}</p>
                  <p className="text-[#CB154E] text-[11px] font-semibold mt-0.5">{t.role}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right – content */}
          <div>
            <SectionHeader
              badge="Our Trainers"
              title="Learn from Experienced Healthcare Professionals"
              description="Our trainers bring real-world emergency response experience to every session, ensuring you receive practical, applicable knowledge."
              centered={false}
            />
            <ul className="mt-6 space-y-4">
              {highlights.map(({ Icon, text }) => (
                <li key={text} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-xl bg-[#3B3969]/8 border border-[#3B3969]/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Icon className="w-4 h-4 text-[#3B3969]" />
                  </div>
                  <p className="text-[14px] text-[#4B4B60] leading-relaxed mt-1.5">{text}</p>
                </li>
              ))}
            </ul>
            <div className="mt-8 grid grid-cols-3 gap-3">
              {stats.map((s) => (
                <div key={s.label} className="bg-[#F7F7F9] border border-[#E8E8EF] rounded-2xl p-4 text-center">
                  <p className="text-2xl font-black text-[#3B3969]">{s.value}</p>
                  <p className="text-[11px] text-[#9999AA] font-semibold mt-0.5 tracking-wide uppercase">{s.label}</p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
