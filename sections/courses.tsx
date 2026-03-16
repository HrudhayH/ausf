"use client"

import Link from "next/link"
import { ArrowRight, Heart, Shield, GraduationCap } from "lucide-react"

const courses = [
  {
    code: "HLTAID009",
    title: "Provide Cardiopulmonary Resuscitation",
    short: "CPR",
    desc: "Learn to perform CPR on adults, children and infants. Covers the DRSABCD action plan, rescue breaths, chest compressions and AED use in line with Australian Resuscitation Council guidelines.",
    href: "/services/cpr-training",
    Icon: Heart,
    renewal: "12 months",
    duration: "~3–4 hours",
  },
  {
    code: "HLTAID011",
    title: "Provide First Aid",
    short: "First Aid",
    desc: "Australia's most common first aid qualification. Covers all CPR elements plus management of bleeding, burns, fractures, asthma, anaphylaxis, stroke and more.",
    href: "/services/provide-first-aid",
    Icon: Shield,
    renewal: "3 years",
    duration: "~6–8 hours",
  },
  {
    code: "HLTAID012",
    title: "Provide First Aid in an Education & Care Setting",
    short: "Education",
    desc: "Tailored for childcare, early education and school staff. Covers paediatric first aid, infant CPR, anaphylaxis action plans and ACECQA compliance requirements.",
    href: "/services/first-aid-education-care",
    Icon: GraduationCap,
    renewal: "3 years",
    duration: "~8 hours",
  },
]

export function CoursesSection() {
  return (
    <section className="bg-[#F4F2EF] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10">
          <p className="overline mb-4">Accredited Courses</p>
          <h2 className="text-3xl md:text-4xl font-black text-[#0D0D0D] leading-tight tracking-tight">
            Our training programs.
          </h2>
        </div>

        {/* Course list — editorial numbered layout */}
        <div className="space-y-px bg-[#E2DFD8]">
          {courses.map(({ code, title, short, desc, href, Icon, renewal, duration }, i) => (
            <div key={code} className="group grid md:grid-cols-[64px_1fr_auto] gap-6 items-start bg-white hover:bg-[#F4F2EF] transition-colors p-6 md:p-8">
              {/* Number */}
              <div className="hidden md:flex items-center justify-center w-10 h-10 rounded-md bg-[#F4F2EF] group-hover:bg-white border border-[#E2DFD8] transition-colors mt-0.5">
                <span className="text-[13px] font-black text-[#0D0D0D]/30">{String(i + 1).padStart(2, "0")}</span>
              </div>

              {/* Content */}
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  <span className="text-[10.5px] font-black tracking-[0.16em] text-[#3B3969] uppercase bg-[#3B3969]/8 px-2.5 py-1 rounded-sm">{code}</span>
                  <span className="text-[10.5px] font-bold tracking-[0.1em] text-white bg-[#CB154E] px-2.5 py-1 rounded-sm uppercase">{short}</span>
                </div>
                <h3 className="text-[16px] font-bold text-[#0D0D0D] leading-snug mb-2 group-hover:text-[#CB154E] transition-colors">
                  {title}
                </h3>
                <p className="text-[13.5px] text-[#0D0D0D]/50 leading-relaxed max-w-2xl mb-4">{desc}</p>
                <div className="flex flex-wrap gap-4 text-[12px] text-[#0D0D0D]/40 font-medium">
                  <span>Duration: <strong className="text-[#0D0D0D]/60">{duration}</strong></span>
                  <span>Renewal: <strong className="text-[#0D0D0D]/60">{renewal}</strong></span>
                  <span>Delivery: <strong className="text-[#0D0D0D]/60">Face-to-face & blended</strong></span>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col items-end gap-3 md:pt-1">
                <div className="w-10 h-10 rounded-md bg-[#F4F2EF] border border-[#E2DFD8] flex items-center justify-center group-hover:bg-[#CB154E] group-hover:border-[#CB154E] transition-all duration-200">
                  <Icon className="w-4.5 h-4.5 text-[#0D0D0D]/40 group-hover:text-white transition-colors" style={{ width: "18px", height: "18px" }} />
                </div>
                <Link
                  href={href}
                  className="flex items-center gap-1 text-[12px] font-bold text-[#CB154E] whitespace-nowrap hover:gap-2 transition-all duration-200"
                >
                  Details <ArrowRight className="w-3 h-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <p className="mt-5 text-[12.5px] text-[#0D0D0D]/40 text-center">
          All courses delivered in partnership with Healthcorp (RTO 91222). Qualifications are nationally recognised.
        </p>
      </div>
    </section>
  )
}
