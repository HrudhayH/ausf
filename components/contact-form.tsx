"use client"

import { useState } from "react"
import { CheckCircle2, Loader2, ArrowRight } from "lucide-react"

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setError(null)
    const form = e.currentTarget
    const data = new FormData(form)
    try {
      const res = await fetch("/api/send-booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: data.get("fullName"),
          organisation: data.get("organisation"),
          participants: data.get("participants"),
          phone: data.get("phone"),
          email: data.get("email"),
          message: data.get("message"),
        }),
      })
      if (!res.ok) {
        const json = await res.json().catch(() => ({}))
        throw new Error(json.error || "Request failed")
      }
      setIsSubmitted(true)
    } catch (err: any) {
      setError(err.message || "Failed to send your enquiry. Please try again or call us directly.")
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isSubmitted) {
    return (
      <div className="text-center py-16 animate-scale-in">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 flex items-center justify-center mx-auto mb-5">
          <CheckCircle2 className="w-8 h-8 text-emerald-500" />
        </div>
        <h3 className="text-xl font-bold text-[#1a1a2e] mb-2">Enquiry Received</h3>
        <p className="text-[#6B6B80] max-w-sm mx-auto text-[15px] leading-relaxed">
          We will be in touch shortly to discuss your training requirements.
        </p>
      </div>
    )
  }

  const inputClass = "w-full bg-[#F7F7F9] border border-[#E8E8EF] rounded-xl px-4 py-3.5 text-[14.5px] text-[#1a1a2e] placeholder:text-[#9999AA] font-medium focus:outline-none focus:border-[#3B3969] focus:bg-white transition-all duration-200"

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input id="fullName" name="fullName" placeholder="Full Name *" required className={inputClass} />
        <input id="organisation" name="organisation" placeholder="Organisation" className={inputClass} />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input id="email" name="email" type="email" placeholder="Email Address *" required className={inputClass} />
        <input id="phone" name="phone" type="tel" placeholder="Phone Number" className={inputClass} />
      </div>
      <input id="participants" name="participants" placeholder="Number of Participants" className={inputClass} />
      <textarea
        id="message" name="message"
        placeholder="Tell us about your training requirements... *"
        rows={4} required
        className={`${inputClass} resize-none`}
      />
      {error && <p className="text-sm text-red-500 font-medium">{error}</p>}
      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex items-center justify-center gap-2 w-full h-13 py-4 bg-[#CB154E] text-white text-[14.5px] font-semibold rounded-xl shadow-[0_4px_16px_rgba(203,21,78,0.3)] hover:bg-[#a81040] hover:-translate-y-px hover:shadow-[0_8px_24px_rgba(203,21,78,0.4)] transition-all duration-200 disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Send Enquiry <ArrowRight className="w-4 h-4" /></>}
      </button>
    </form>
  )
}
