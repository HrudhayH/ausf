import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { NewsletterSection } from "@/sections/newsletter"
import { Quote, Star } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Client Testimonials | First Aid Network Australia",
  description: "Hear from organisations and individuals across Australia who have experienced our training programs and services.",
}

const testimonials = [
  {
    content: "The First Aid Network training was outstanding. Our staff now feel confident and prepared to handle emergencies in our childcare centre. The trainer made complex concepts easy to understand and the hands-on practice was invaluable.",
    author: "Sarah Mitchell",
    role: "Centre Director",
    organisation: "Little Stars Early Learning",
    rating: 5,
  },
  {
    content: "We've been using First Aid Network for our workplace first aid training for over three years. The trainers are professional, knowledgeable, and make the sessions engaging. Highly recommend their services.",
    author: "James Thompson",
    role: "WHS Manager",
    organisation: "BuildRight Construction",
    rating: 5,
  },
  {
    content: "Excellent event medical coverage for our community festival. The team was professional, prepared, and handled several incidents efficiently. We'll definitely be booking them again next year.",
    author: "Emma Chen",
    role: "Event Coordinator",
    organisation: "Riverside Festival Committee",
    rating: 5,
  },
  {
    content: "Our staff appreciated the practical approach to the training. The scenario-based learning really helped cement the knowledge and gave everyone confidence to respond in real situations.",
    author: "Michael Roberts",
    role: "Operations Manager",
    organisation: "Regional Mining Co",
    rating: 5,
  },
  {
    content: "The anaphylaxis management training was exactly what our school needed. The trainer was patient, thorough, and ensured all staff could confidently use an EpiPen by the end of the session.",
    author: "Jennifer Walsh",
    role: "School Principal",
    organisation: "Greenwood Primary School",
    rating: 5,
  },
  {
    content: "Flexible scheduling and on-site delivery made it easy to train our entire team. The customised content addressed our specific workplace hazards perfectly.",
    author: "David Lee",
    role: "HR Director",
    organisation: "Coastal Manufacturing",
    rating: 5,
  },
  {
    content: "The CPR refresher course was quick, efficient, and our staff left feeling confident. The trainer was fantastic at explaining the latest guidelines and techniques.",
    author: "Amanda Price",
    role: "Practice Manager",
    organisation: "City Dental Clinic",
    rating: 5,
  },
  {
    content: "First Aid Network provided excellent medical support for our school athletics carnival. Having qualified first aiders on site gave us peace of mind throughout the day.",
    author: "Robert Kelly",
    role: "Sports Coordinator",
    organisation: "St Mary's College",
    rating: 5,
  },
  {
    content: "The training was engaging, practical and relevant. Our team now has the skills and confidence to respond effectively to workplace emergencies. Thank you First Aid Network!",
    author: "Lisa Turner",
    role: "Office Manager",
    organisation: "Turner Legal Services",
    rating: 5,
  },
]

const stats = [
  { value: "10,000+", label: "Participants Trained" },
  { value: "500+",    label: "Organisations Served" },
  { value: "98%",     label: "Satisfaction Rate" },
  { value: "15+",     label: "Years Experience" },
]

export default function TestimonialsPage() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-[#0f0e1e] pt-20 pb-14 md:pt-24 md:pb-16 relative overflow-hidden">
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{ backgroundImage: "radial-gradient(circle at 1.5px 1.5px, white 1px, transparent 0)", backgroundSize: "28px 28px" }}
          />
          <div className="absolute top-0 right-0 w-[500px] h-[300px] bg-[#CB154E]/8 blur-[100px] pointer-events-none" />
          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-5 h-[1.5px] bg-[#CB154E]" />
              <span className="text-[11px] font-bold tracking-[0.18em] text-[#CB154E] uppercase">Testimonials</span>
              <span className="w-5 h-[1.5px] bg-[#CB154E]" />
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
              What Our Clients Say
            </h1>
            <p className="text-white/50 text-[15px] max-w-2xl leading-relaxed mb-10">
              Hear from organisations and individuals across Australia who have experienced our training programs and services.
            </p>
            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {stats.map((stat) => (
                <div key={stat.label} className="bg-white/[0.04] border border-white/[0.07] rounded-2xl px-5 py-4 text-center">
                  <p className="text-2xl font-black text-white">{stat.value}</p>
                  <p className="text-[11px] text-white/40 font-semibold mt-0.5 tracking-wide uppercase">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Grid */}
        <section className="py-14 md:py-16 bg-[#F7F7F9]">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
              {testimonials.map((t, i) => (
                <div key={i} className="bg-white rounded-2xl border border-[#E8E8EF] p-6 flex flex-col hover:shadow-[0_8px_40px_-8px_rgba(59,57,105,0.12)] hover:border-[#3B3969]/15 transition-all duration-300">
                  <Quote className="w-8 h-8 text-[#CB154E]/20 mb-3 flex-shrink-0" />
                  <div className="flex gap-1 mb-4">
                    {Array.from({ length: t.rating }).map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-[#CB154E] text-[#CB154E]" />
                    ))}
                  </div>
                  <blockquote className="text-[#4B4B60] text-[14px] leading-relaxed flex-1 mb-5">
                    &ldquo;{t.content}&rdquo;
                  </blockquote>
                  <div className="border-t border-[#E8E8EF] pt-4">
                    <p className="text-[14px] font-bold text-[#1a1a2e]">{t.author}</p>
                    <p className="text-[12px] text-[#9999AA] mt-0.5">{t.role}, {t.organisation}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}
