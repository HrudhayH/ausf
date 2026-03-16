import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ServicesSection } from "@/sections/services"
import { NewsletterSection } from "@/sections/newsletter"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Our Services | First Aid Network Australia",
  description: "Comprehensive health and safety solutions including CPR, First Aid, Event Medics, and Drug & Alcohol Testing.",
}

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Page hero */}
        <section className="bg-[#0f0e1e] pt-20 pb-14 md:pt-24 md:pb-16 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1px, transparent 0)", backgroundSize: "28px 28px" }}
          />
          <div className="absolute top-0 right-0 w-[400px] h-[300px] bg-[#CB154E]/10 blur-[80px] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-[1.5px] bg-[#CB154E]" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#CB154E] uppercase">Our Services</span>
              <span className="w-5 h-[1.5px] bg-[#CB154E]" />
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
              Comprehensive Health &amp; Safety Solutions
            </h1>
            <p className="text-white/50 text-[15px] max-w-2xl leading-relaxed">
              From nationally recognised first aid training to on-site event medical coverage — we deliver practical, life-saving skills across Australia.
            </p>
          </div>
        </section>

        <ServicesSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}
