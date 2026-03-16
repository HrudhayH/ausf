import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, ArrowRight, Instagram, Facebook, Linkedin } from "lucide-react"
import logo from "@/public/images/logo.png"

const serviceLinks = [
  { name: "Provide CPR (HLTAID009)",            href: "/services/cpr-training" },
  { name: "Provide First Aid (HLTAID011)",       href: "/services/provide-first-aid" },
  { name: "First Aid in Education (HLTAID012)",  href: "/services/first-aid-education-care" },
  { name: "Anaphylaxis & Asthma",                href: "/services/anaphylaxis-asthma-training" },
  { name: "Drug & Alcohol Testing",              href: "/services/drug-alcohol-testing" },
  { name: "Event Medics",                        href: "/services/event-medics" },
  { name: "Custom Training",                     href: "/services/custom-training" },
]

const companyLinks = [
  { name: "About Us",      href: "/about" },
  { name: "Events",        href: "/events" },
  { name: "Statistics",    href: "/statistics" },
  { name: "Testimonials",  href: "/testimonials" },
  { name: "Contact",       href: "/contact" },
  { name: "Book Training", href: "/book-training" },
]

export function Footer() {
  return (
    <footer className="bg-[#0D0D0D] text-white">
      {/* ── CTA Banner ── */}
      <div className="border-b border-white/[0.07]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] text-[#CB154E] uppercase mb-2">Ready to get started?</p>
            <h2 className="text-2xl md:text-3xl font-black text-white leading-tight">
              Book first aid training for your team today.
            </h2>
          </div>
          <Link
            href="/book-training"
            className="flex-shrink-0 flex items-center gap-2 h-12 px-7 bg-[#CB154E] text-white text-[13.5px] font-bold rounded-md hover:bg-[#a81040] transition-colors shadow-[0_4px_20px_rgba(203,21,78,0.35)]"
          >
            Book Now <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className="mx-auto max-w-7xl px-6 lg:px-8 py-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <Link href="/">
            <Image src={logo} alt="First Aid Network Australia" className="h-9 w-auto brightness-0 invert mb-5" width={160} height={36} />
          </Link>
          <p className="text-[13.5px] text-white/45 leading-relaxed mb-6 max-w-xs">
            Australia's trusted provider of nationally recognised first aid training and event medical services.
          </p>
          {/* RTO badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-md bg-white/[0.06] border border-white/[0.08]">
            <span className="text-[10px] font-black tracking-[0.14em] text-white/40 uppercase">RTO</span>
            <span className="w-px h-3 bg-white/10" />
            <span className="text-[13px] font-bold text-white">Healthcorp 91222</span>
          </div>
          {/* Socials */}
          <div className="flex gap-3 mt-6">
            {[
              { Icon: Facebook,  href: "#" },
              { Icon: Instagram, href: "#" },
              { Icon: Linkedin,  href: "#" },
            ].map(({ Icon, href }) => (
              <a key={href} href={href} className="w-9 h-9 rounded-md bg-white/[0.06] flex items-center justify-center text-white/40 hover:text-white hover:bg-white/[0.12] transition-colors">
                <Icon className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>

        {/* Services */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-white/30 uppercase mb-4">Services</p>
          <ul className="space-y-2.5">
            {serviceLinks.map((s) => (
              <li key={s.name}>
                <Link href={s.href} className="text-[13.5px] text-white/50 hover:text-white transition-colors">
                  {s.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Company */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-white/30 uppercase mb-4">Company</p>
          <ul className="space-y-2.5">
            {companyLinks.map((c) => (
              <li key={c.name}>
                <Link href={c.href} className="text-[13.5px] text-white/50 hover:text-white transition-colors">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <p className="text-[11px] font-bold tracking-[0.16em] text-white/30 uppercase mb-4">Contact</p>
          <ul className="space-y-4">
            <li>
              <a href="tel:1300FIRSTAID" className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-md bg-[#CB154E]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Phone className="w-3.5 h-3.5 text-[#CB154E]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/30 font-semibold uppercase tracking-wider mb-0.5">Phone</p>
                  <p className="text-[14px] text-white/70 group-hover:text-white transition-colors font-semibold">1300 FIRST AID</p>
                </div>
              </a>
            </li>
            <li>
              <a href="mailto:info@firstaidnetwork.com.au" className="flex items-start gap-3 group">
                <div className="w-8 h-8 rounded-md bg-[#CB154E]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Mail className="w-3.5 h-3.5 text-[#CB154E]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/30 font-semibold uppercase tracking-wider mb-0.5">Email</p>
                  <p className="text-[13px] text-white/70 group-hover:text-white transition-colors font-medium break-all">info@firstaidnetwork.com.au</p>
                </div>
              </a>
            </li>
            <li>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-md bg-[#CB154E]/15 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <MapPin className="w-3.5 h-3.5 text-[#CB154E]" />
                </div>
                <div>
                  <p className="text-[11px] text-white/30 font-semibold uppercase tracking-wider mb-0.5">Service Area</p>
                  <p className="text-[14px] text-white/70 font-medium">Australia Wide</p>
                </div>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="border-t border-white/[0.07]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-[12px] text-white/30">
            © {new Date().getFullYear()} First Aid Network Australia. All rights reserved.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Service"].map((t) => (
              <Link key={t} href="#" className="text-[12px] text-white/30 hover:text-white/60 transition-colors">
                {t}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
