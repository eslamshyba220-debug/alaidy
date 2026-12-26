import type { MetadataRoute } from "next"
import { getSiteContent } from "./_lib/site-content"

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://www.alaidygroup.com"
  const routes = ["/", "/about", "/free-consultation", "/contact", "/uae-55", "/privacy-policy", "/terms-of-use", ...getSiteContent("en").services.map(service => `/services/${service.slug}`)]
  return routes.flatMap(route => (["en", "ar"] as const).map(locale => ({
    url: `${base}/${locale}${route === "/" ? "" : route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "/" ? 1 : 0.7,
    alternates: { languages: { en: `${base}/en${route === "/" ? "" : route}`, ar: `${base}/ar${route === "/" ? "" : route}` } },
  })))
}
