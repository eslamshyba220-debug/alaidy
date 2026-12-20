"use client"

import { usePathname } from "next/navigation"
import { useEffect } from "react"

const targets = [
  "main section h2",
  "main section .eyebrow",
  "main section h2 + p",
  ".trust-bar > div",
  ".campaign-banner",
  ".about-image",
  ".about-layout > div > p",
  ".feature-list article",
  ".bank-tile",
  ".journey-copy > *",
  ".process-card",
  ".service-category > h3",
  ".service-card",
  ".cta-band",
  ".review-card",
  ".help-grid article",
  ".company-grid article",
  ".faq-layout > *",
  ".closing-cta .container > *",
  ".lead-form",
  ".numbered-steps li",
  ".contact-image",
  ".service-hero-inner > *",
  ".page-hero .container > *",
  ".campaign-art",
  ".site-footer .footer-main > div",
].join(",")

export default function SiteAnimations() {
  const pathname = usePathname()

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return
    document.documentElement.classList.add("anim-ready")

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.classList.add("is-visible")
        observer.unobserve(entry.target)
      }
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 })

    const elements = Array.from(document.querySelectorAll<HTMLElement>(targets)).filter(el => !el.closest(".hero"))
    for (const el of elements) {
      if (el.classList.contains("anim")) continue
      const siblings = el.parentElement ? Array.from(el.parentElement.children).filter(child => child.matches(targets)) : []
      const index = Math.max(0, siblings.indexOf(el))
      el.style.setProperty("--anim-delay", `${Math.min(index, 6) * 80}ms`)
      el.classList.add("anim")
      observer.observe(el)
    }

    return () => observer.disconnect()
  }, [pathname])

  return null
}
