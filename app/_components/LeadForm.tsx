"use client"

import { useState, type FormEvent } from "react"
import type { SiteContent } from "../_lib/site-content"
import { WHATSAPP_NUMBER } from "../_lib/consultation"

export default function LeadForm({ content, locale, service }: { content: SiteContent; locale: "en" | "ar"; service?: string }) {
  const [whatsAppUrl, setWhatsAppUrl] = useState("")
  const [popupBlocked, setPopupBlocked] = useState(false)
  const formCopy = content.freeConsultation
  const labels = formCopy.f

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = Object.fromEntries(new FormData(event.currentTarget).entries()) as Record<string, string>
    if (data.website) return
    // Opens WhatsApp with the enquiry ready to send to the company number.
    const lines = [
      locale === "ar" ? "طلب استشارة جديد من الموقع" : "New consultation request from the website",
      "",
      `${labels[0]}: ${data.name.trim()}`,
      `${labels[1]}: ${data.phone.trim()}`,
      `${labels[2]}: ${data.email.trim()}`,
      `${labels[3].replace("▾", "").trim()}: ${data.service}`,
    ]
    if (data.message?.trim()) lines.push(`${labels[4]}: ${data.message.trim()}`)
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`
    setWhatsAppUrl(url)
    const opened = window.open(url, "_blank")
    if (opened) opened.opener = null
    setPopupBlocked(!opened)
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
      <button className="button button-orange" type="submit">{formCopy.sub}</button>
      {whatsAppUrl && (
        <p className="form-success" role="status">
          {popupBlocked
            ? (locale === "ar" ? "لم يفتح واتساب تلقائيًا. " : "WhatsApp did not open automatically. ")
            : (locale === "ar" ? "تم تجهيز طلبك في واتساب، اضغط إرسال لإكماله. " : "Your request is ready in WhatsApp. Press send to complete it. ")}
          <a href={whatsAppUrl} target="_blank" rel="noopener noreferrer">{locale === "ar" ? "فتح واتساب" : "Open WhatsApp"}</a>
        </p>
      )}
    </form>
  )
}
