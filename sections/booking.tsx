"use client"

import { SectionHeader } from "@/components/section-header"
import { ContactForm } from "@/components/contact-form"
import { Phone, Mail, Clock, MapPin } from "lucide-react"

const contactItems = [
  { Icon: Phone, title: "Call Us", value: "1300 FIRST AID" },
  { Icon: Mail, title: "Email Us", value: "info@firstaidnetwork.com.au" },
  { Icon: Clock, title: "Flexible Scheduling", value: "Weekdays, weekends & evenings" },
  { Icon: MapPin, title: "Australia Wide", value: "Servicing all of Australia" },
]

export function BookingSection() {
  return (
    <section className="py-14 md:py-16 bg-white">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <SectionHeader
          badge="Get Started"
          title="Book Your First Aid Training Today"
          description="Ready to upskill your team? Fill out the form and we'll be in touch to discuss your training requirements."
        />
        <div className="grid lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            {contactItems.map(({ Icon, title, value }) => (
              <div key={title} className="flex items-start gap-4 p-5 rounded-2xl bg-[#F7F7F9] border border-[#E8E8EF]">
                <div className="w-10 h-10 rounded-xl bg-[#CB154E]/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-4.5 h-4.5 text-[#CB154E]" />
                </div>
                <div>
                  <p className="text-[11px] font-bold tracking-[0.12em] text-[#9999AA] uppercase mb-0.5">{title}</p>
                  <p className="text-[14.5px] font-semibold text-[#1a1a2e]">{value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-[#E8E8EF] p-7 md:p-8 shadow-[0_4px_24px_-4px_rgba(59,57,105,0.08)]">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
