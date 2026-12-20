"use client"

import { useState, type FormEvent } from "react"
import type { SiteContent } from "../_lib/site-content"

export default function LeadForm({ content, locale, service }: { content: SiteContent; locale: "en" | "ar"; service?: string }) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle")
  const [message, setMessage] = useState("")
  const formCopy = content.freeConsultation
  const labels = formCopy.f

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("sending")
    setMessage("")
    const data = Object.fromEntries(new FormData(event.currentTarget).entries())
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...data, locale, type: "Free consultation" }),
      })
      const result = await response.json() as { error?: string }
      if (!response.ok) throw new Error(result.error || (locale === "ar" ? "تعذر إرسال الطلب. حاول مرة أخرى." : "We couldn't send your request. Please try again."))
      event.currentTarget.reset()
      setStatus("sent")
      setMessage(locale === "ar" ? "وصل طلبك. سيتواصل معك فريقنا قريبًا." : "Your request has been received. Our team will be in touch.")
    } catch (error) {
      setStatus("error")
      setMessage(error instanceof Error ? error.message : (locale === "ar" ? "تعذر إرسال الطلب." : "We couldn't send your request."))
    }
  }

  return (
    <form className="lead-form" onSubmit={submit}>
      <h3>{formCopy.form}</h3>
      <label>{labels[0]}<input name="name" autoComplete="name" required maxLength={120} /></label>
      <label>{labels[1]}<input name="phone" type="tel" autoComplete="tel" dir="ltr" required maxLength={32} /></label>
      <label>{labels[2]}<input name="email" type="email" autoComplete="email" dir="ltr" required maxLength={254} /></label>
      <label>{labels[3]}<select name="service" defaultValue={service ?? ""} required>
        <option value="" disabled>{locale === "ar" ? "اختر الخدمة" : "Choose a service"}</option>
        {content.services.map(item => <option value={item.name} key={item.slug}>{item.name}</option>)}
      </select></label>
      <label>{labels[4]}<textarea name="message" rows={4} maxLength={3000} /></label>
      <label className="honeypot" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
      <label className="consent"><input name="consent" type="checkbox" required />{formCopy.agree}</label>
      <button className="button button-orange" type="submit" disabled={status === "sending"}>
        {status === "sending" ? (locale === "ar" ? "جارٍ الإرسال…" : "Sending…") : formCopy.sub}
      </button>
      {message && <p className={status === "error" ? "form-error" : "form-success"} role={status === "error" ? "alert" : "status"}>{message}</p>}
    </form>
  )
}
