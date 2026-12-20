"use client"

import Image from "next/image"
import { useEffect, useState } from "react"

const slides = ["skyline", "bank", "villa", "keys"] as const

export default function HeroSlider({ locale, labels }: { locale: "en" | "ar"; labels: string[] }) {
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => setActive(current => (current + 1) % slides.length), 5500)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <div className="hero-visual" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      {slides.map((slide, index) => (
        <Image
          key={slide}
          src={`/images/hero/hero-${slide}${locale === "ar" ? "-rtl" : ""}.png`}
          alt=""
          fill
          priority={index === 0}
          sizes="100vw"
          className={`hero-photo${index === active ? " hero-photo-active" : ""}`}
        />
      ))}
      <div className="hero-shade" />
      <div className="hero-dots" role="tablist" aria-label={locale === "ar" ? "شرائح المقدمة" : "Hero slides"}>
        {slides.map((slide, index) => (
          <button
            key={slide}
            type="button"
            role="tab"
            aria-selected={index === active}
            aria-label={`${String(index + 1).padStart(2, "0")} ${labels[index]}`}
            onClick={() => setActive(index)}
          >
            <span>{String(index + 1).padStart(2, "0")}</span>{labels[index]}
          </button>
        ))}
      </div>
    </div>
  )
}
