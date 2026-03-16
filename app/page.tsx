import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Hero } from "@/sections/hero"
import { StatisticsSection } from "@/sections/statistics"
import { ServicesSection } from "@/sections/services"
import { CoursesSection } from "@/sections/courses"
import { EventsSection } from "@/sections/events"
import { TrainersSection } from "@/sections/trainers"
import { TestimonialsSection } from "@/sections/testimonials"
import { BookingSection } from "@/sections/booking"
import { NewsletterSection } from "@/sections/newsletter"

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <StatisticsSection />
        <ServicesSection />
        <CoursesSection />
        <EventsSection />
        <TrainersSection />
        <TestimonialsSection />
        <BookingSection />
        <NewsletterSection />
      </main>
      <Footer />
    </>
  )
}
