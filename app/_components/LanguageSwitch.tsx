"use client"

import type { Locale } from "../_lib/i18n"

export default function LanguageSwitch({ locale }: { locale: Locale }) {
  function change(language: Locale) {
    document.cookie = `site-language=${language}; Path=/; Max-Age=31536000; SameSite=Lax`
    const path = window.location.pathname.replace(/^\/(?:en|ar)(?=\/|$)/, "") || "/"
    const search = window.location.search
    window.location.assign(`/${language}${path === "/" ? "" : path}${search}${window.location.hash}`)
  }
  return <div className="language-switch" dir="ltr">
    <button type="button" lang="en" aria-pressed={locale === "en"} onClick={() => change("en")}>EN</button>
    <span>|</span>
    <button type="button" lang="ar" aria-pressed={locale === "ar"} onClick={() => change("ar")}>العربية</button>
  </div>
}
