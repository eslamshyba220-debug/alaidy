import english from "./content/en.json"
import arabic from "./content/ar.json"
import type { Locale } from "./i18n"
import { createElement } from "react"

export type SiteContent = typeof english

export function getSiteContent(locale: Locale): SiteContent {
  return locale === "ar" ? (arabic as SiteContent) : english
}

export function richText(value: string) {
  return value.split(/(<em>.*?<\/em>|<br\s*\/?>|<b>.*?<\/b>)/g).map((part, index) => {
    if (part.startsWith("<em>")) return createElement("em", { key: index }, part.slice(4, -5))
    if (part.startsWith("<b>")) return createElement("strong", { key: index }, part.slice(3, -4))
    if (part.startsWith("<br")) return createElement("br", { key: index })
    return part
  })
}
