import { NextResponse } from "next/server"
import { z } from "zod"

const schema = z.object({
  name: z.string().trim().min(2).max(120),
  phone: z.string().trim().min(7).max(32),
  email: z.string().trim().email().max(254),
  service: z.string().trim().min(1).max(120),
  message: z.string().max(3000).optional().default(""),
  type: z.string().trim().max(80).optional().default("Website enquiry"),
  locale: z.enum(["en", "ar"]).optional().default("en"),
  consent: z.literal("on"),
  website: z.string().optional(),
})

const requests = new Map<string, number[]>()
type Locale = "en" | "ar"

function requestLocale(request: Request, input?: unknown): Locale {
  if (input && typeof input === "object" && "locale" in input && input.locale === "ar") return "ar"
  if (request.headers.get("cookie")?.includes("site-language=ar")) return "ar"
  return "en"
}

function errorResponse(locale: Locale, status: number, message: string) {
  const translations: Record<string, string> = {
    "Too many requests. Please try again shortly.": "طلبات كثيرة. يُرجى المحاولة بعد قليل.",
    "Invalid JSON request.": "تعذّر قراءة الطلب.",
    "Please check your contact details and try again.": "يرجى التحقق من بيانات التواصل والموافقة ثم المحاولة مجددًا.",
    "Submission rejected.": "تم رفض الطلب.",
    "Contact email is not configured. Please call 0542328018 or email info@alaidygroup.com.": "لم يتم إعداد البريد الإلكتروني. يُرجى الاتصال على 0542328018 أو مراسلتنا على info@alaidygroup.com.",
    "We couldn't deliver your request right now. Please email info@alaidygroup.com.": "تعذّر إرسال طلبك حاليًا. يُرجى مراسلتنا على info@alaidygroup.com.",
  }
  return NextResponse.json({ error: locale === "ar" ? translations[message] : message }, { status })
}

export async function POST(request: Request) {
  const locale = requestLocale(request)
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  const ip = forwarded || "unknown"
  const now = Date.now()
  const recent = (requests.get(ip) ?? []).filter(timestamp => now - timestamp < 60_000)
  if (recent.length >= 5) return errorResponse(locale, 429, "Too many requests. Please try again shortly.")
  if (requests.size > 10_000) {
    for (const [key, timestamps] of requests) {
      if (!timestamps.some(timestamp => now - timestamp < 60_000)) requests.delete(key)
    }
  }
  recent.push(now)
  requests.set(ip, recent)

  let input: unknown
  try {
    input = await request.json()
  } catch {
    return errorResponse(locale, 400, "Invalid JSON request.")
  }
  const localeForInput = requestLocale(request, input)
  const parsed = schema.safeParse(input)
  if (!parsed.success) return errorResponse(localeForInput, 400, "Please check your contact details and try again.")
  if (parsed.data.website) return errorResponse(localeForInput, 400, "Submission rejected.")

  const apiKey = process.env.RESEND_API_KEY
  const sender = process.env.CONTACT_FROM
  if (!apiKey || !sender) return errorResponse(localeForInput, 503, "Contact email is not configured. Please call 0542328018 or email info@alaidygroup.com.")

  const { name, phone, email, service, message, type } = parsed.data
  try {
    const delivery = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { authorization: `Bearer ${apiKey}`, "content-type": "application/json" },
      body: JSON.stringify({
        from: sender,
        to: [process.env.CONTACT_TO || "info@alaidygroup.com"],
        reply_to: email,
        subject: `${type.replace(/[\r\n]/g, " ")} — ${service}`,
        text: [`Name: ${name}`, `Phone: ${phone}`, `Email: ${email}`, `Service: ${service}`, `Locale: ${localeForInput}`, "", message].join("\n"),
      }),
    })
    if (!delivery.ok) {
      const detail = await delivery.text()
      console.error("Contact email delivery failed", delivery.status, detail)
      return errorResponse(localeForInput, 502, "We couldn't deliver your request right now. Please email info@alaidygroup.com.")
    }
  } catch (error) {
    console.error("Contact email request failed", error)
    return errorResponse(localeForInput, 502, "We couldn't deliver your request right now. Please email info@alaidygroup.com.")
  }
  return NextResponse.json({ ok: true })
}
