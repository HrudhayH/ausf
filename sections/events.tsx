"use client"

import Link from "next/link"
import { ArrowRight, Calendar, MapPin, Users } from "lucide-react"

const featured = {
  title: "Community First Aid Day",
  date: "Saturday 19 July 2025",
  time: "9:00 am – 1:00 pm",
  location: "Parramatta Community Centre, NSW",
  seats: 40,
  desc: "Join us for a free community awareness day. Learn the basics of CPR, use an AED, and practice bandaging. Open to everyone — no booking required.",
  tag: "Free Entry",
}

const upcoming = [
  {
    date: "26 Jul",
    month: "2025",
    title: "CPR Refresher — Western Sydney",
    location: "Blacktown Civic Centre",
    seats: 20,
    type: "CPR",
  },
  {
    date: "2 Aug",
    month: "2025",
    title: "First Aid Basics for Parents",
    location: "Penrith Community Hall",
    seats: 25,
    type: "First Aid",
  },
  {
    date: "9 Aug",
    month: "2025",
    title: "Workplace First Aid — Liverpool",
    location: "Liverpool Business Hub",
    seats: 30,
    type: "Workplace",
  },
]

export function EventsSection() {
  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Header row */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10">
          <div>
            <p className="overline mb-4">Upcoming Events</p>
            <h2 className="text-3xl md:text-4xl font-black text-[#0D0D0D] leading-tight tracking-tight">
              Find a session near you.
            </h2>
          </div>
          <Link
            href="/events"
            className="flex items-center gap-1.5 text-[13px] font-bold text-[#CB154E] hover:gap-2.5 transition-all duration-200 shrink-0"
          >
            All events <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-6">
          {/* Featured event card */}
          <div className="relative overflow-hidden rounded-xl bg-[#0D0D0D] p-8 flex flex-col justify-between min-h-[380px]">
            {/* noise */}
            <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E\")", backgroundSize: "128px" }} />
            {/* glow */}
            <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full bg-[#CB154E]/20 blur-3xl pointer-events-none" />

            <div className="relative">
              <span className="inline-block text-[10.5px] font-black tracking-[0.16em] text-white/40 uppercase mb-4">Featured Event</span>
              <span className="ml-3 inline-block text-[10.5px] font-black tracking-[0.14em] bg-[#CB154E] text-white px-2.5 py-1 rounded-sm uppercase">{featured.tag}</span>
              <h3 className="text-2xl md:text-3xl font-black text-white leading-tight mt-4 mb-3">{featured.title}</h3>
              <p className="text-[13.5px] text-white/50 leading-relaxed max-w-lg">{featured.desc}</p>
            </div>

            <div className="relative mt-6">
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div>
                  <p className="text-[10.5px] text-white/30 uppercase tracking-widest mb-1 flex items-center gap-1"><Calendar className="w-3 h-3" /> Date</p>
                  <p className="text-[13px] font-bold text-white/80">{featured.date}</p>
                  <p className="text-[12px] text-white/40">{featured.time}</p>
                </div>
                <div>
                  <p className="text-[10.5px] text-white/30 uppercase tracking-widest mb-1 flex items-center gap-1"><MapPin className="w-3 h-3" /> Venue</p>
                  <p className="text-[13px] font-bold text-white/80 leading-snug">{featured.location}</p>
                </div>
                <div>
                  <p className="text-[10.5px] text-white/30 uppercase tracking-widest mb-1 flex items-center gap-1"><Users className="w-3 h-3" /> Seats</p>
                  <p className="text-[13px] font-bold text-white/80">{featured.seats} remaining</p>
                </div>
              </div>
              <Link href="/events" className="btn-cta inline-flex items-center gap-2">
                Register free <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Upcoming list */}
          <div className="flex flex-col gap-px bg-[#E2DFD8] rounded-xl overflow-hidden">
            {upcoming.map(({ date, month, title, location, seats, type }) => (
              <div key={title} className="group flex items-start gap-4 bg-[#F4F2EF] hover:bg-white transition-colors p-5 cursor-pointer">
                {/* date box */}
                <div className="shrink-0 w-12 text-center">
                  <p className="text-[22px] font-black text-[#0D0D0D] leading-none">{date}</p>
                  <p className="text-[10px] font-bold text-[#0D0D0D]/30 uppercase tracking-wider mt-0.5">{month}</p>
                </div>
                {/* divider */}
                <div className="w-px self-stretch bg-[#E2DFD8] shrink-0" />
                {/* info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-[9.5px] font-black tracking-[0.14em] text-[#3B3969] uppercase bg-[#3B3969]/8 px-2 py-0.5 rounded-sm">{type}</span>
                      <p className="text-[13.5px] font-bold text-[#0D0D0D] mt-1 leading-snug group-hover:text-[#CB154E] transition-colors">{title}</p>
                      <p className="text-[12px] text-[#0D0D0D]/40 mt-0.5 flex items-center gap-1"><MapPin className="w-3 h-3" />{location}</p>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#CB154E] shrink-0 mt-1 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>
                  <p className="text-[11.5px] text-[#0D0D0D]/30 mt-2">{seats} seats left</p>
                </div>
              </div>
            ))}
            <Link
              href="/events"
              className="flex items-center justify-center gap-2 bg-white text-[13px] font-bold text-[#CB154E] py-4 hover:bg-[#F4F2EF] transition-colors"
            >
              View all events <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
