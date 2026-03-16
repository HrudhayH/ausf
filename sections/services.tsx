"use client"

import Link from "next/link"
import Image from "next/image"
import { ArrowUpRight } from "lucide-react"

const services = [
  {
    title: "Provide CPR",
    code: "HLTAID009",
    desc: "Essential skills to perform CPR on adults, children and infants. Covers AED use and the DRSABCD action plan.",
    image: "/images/course-cpr.png",
    href: "/services/cpr-training",
    tag: "CPR",
  },
  {
    title: "Provide First Aid",
    code: "HLTAID011",
    desc: "Comprehensive first aid — bleeding, burns, fractures, asthma, anaphylaxis and cardiac emergencies.",
    image: "/images/course-first-aid.png",
    href: "/services/provide-first-aid",
    tag: "First Aid",
  },
  {
    title: "First Aid in Education & Care",
    code: "HLTAID012",
    desc: "Tailored for childcare educators and school staff. Covers infant CPR, paediatric emergencies and ACECQA compliance.",
    image: "/images/course-childcare.png",
    href: "/services/first-aid-education-care",
    tag: "Education",
  },
  {
    title: "Anaphylaxis & Asthma",
    code: "Management Training",
    desc: "Prevention, recognition and emergency management of anaphylaxis and asthma incidents. Ideal for schools.",
    image: "/images/hero-training.png",
    href: "/services/anaphylaxis-asthma-training",
    tag: "Clinical",
  },
  {
    title: "RAMOAP Training",
    code: "NSW Teachers",
    desc: "Regulatory Authority Medication & Obesity Awareness Program specifically designed for NSW teachers.",
    image: "/images/trainer.png",
    href: "/services/ramoap-training",
    tag: "RAMOAP",
  },
  {
    title: "Community Clinical Awareness",
    code: "Awareness Program",
    desc: "Raising health literacy across communities with practical clinical awareness and safety skills.",
    image: "/images/cpr-classroom.png",
    href: "/services/community-clinical-awareness",
    tag: "Community",
  },
  {
    title: "Drug & Alcohol Testing",
    code: "Workplace Program",
    desc: "On-site saliva testing services to support workplace safety compliance and duty-of-care obligations.",
    image: "/images/trainer-1.png",
    href: "/services/drug-alcohol-testing",
    tag: "Testing",
  },
  {
    title: "Event Medics",
    code: "On-Site Support",
    desc: "Qualified medics for carnivals, sports events, corporate functions and community gatherings.",
    image: "/images/event-medical.png",
    href: "/services/event-medics",
    tag: "Events",
  },
  {
    title: "Custom Training",
    code: "Tailored Programs",
    desc: "Bespoke training programs built around your organisation's specific risks, industry and team size.",
    image: "/images/trainer-2.png",
    href: "/services/custom-training",
    tag: "Custom",
  },
]

export function ServicesSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-10">
          <div>
            <p className="overline mb-4">What We Offer</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0D0D0D] leading-tight tracking-tight">
              Training programs for<br />every need.
            </h2>
          </div>
          <Link
            href="/services"
            className="flex items-center gap-2 text-[13.5px] font-bold text-[#0D0D0D]/50 hover:text-[#CB154E] transition-colors"
          >
            View all services <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-[#E2DFD8]">
          {services.map(({ title, code, desc, image, href, tag }) => (
            <Link
              key={title}
              href={href}
              className="group relative bg-white p-6 flex flex-col gap-4 hover:bg-[#F4F2EF] transition-colors duration-200"
            >
              {/* Image */}
              <div className="relative aspect-[16/10] rounded-lg overflow-hidden bg-[#F4F2EF]">
                <Image
                  src={image}
                  alt={title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/30 to-transparent" />
                <span className="absolute top-3 left-3 text-[10px] font-black tracking-[0.16em] text-white bg-[#CB154E] px-2.5 py-1 rounded-sm uppercase">
                  {tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex-1">
                <p className="text-[10.5px] font-bold tracking-[0.14em] text-[#0D0D0D]/35 uppercase mb-1">{code}</p>
                <h3 className="text-[15px] font-bold text-[#0D0D0D] leading-snug mb-2 group-hover:text-[#CB154E] transition-colors">
                  {title}
                </h3>
                <p className="text-[13px] text-[#0D0D0D]/50 leading-relaxed line-clamp-3">{desc}</p>
              </div>

              {/* Arrow indicator */}
              <div className="flex items-center gap-1 text-[12px] font-bold text-[#CB154E] opacity-0 group-hover:opacity-100 transition-opacity -translate-y-1 group-hover:translate-y-0 duration-200">
                Learn more <ArrowUpRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
