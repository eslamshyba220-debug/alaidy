import Image from "next/image"
import Link from "next/link"
import type { Locale } from "../_lib/i18n"
import { getSiteContent, richText, type SiteContent } from "../_lib/site-content"
import HeroSlider from "./HeroSlider"
import LeadForm from "./LeadForm"
import LanguageSwitch from "./LanguageSwitch"
import SiteAnimations from "./SiteAnimations"
import { getLegalDocument } from "../_lib/legal"

type Props = { locale: Locale }
const asset = (path: string) => path.startsWith("/") ? path : `/images/${path}`

function Header({ locale, content }: { locale: Locale; content: SiteContent }) {
  const ui = content.ui
  const grouped = [
    { title: ui.fin, services: content.services.filter(item => item.category === "banking-financial") },
    { title: ui.biz, services: content.services.filter(item => item.category === "business-digital") },
  ]
  return <>
    <div className="topbar"><div className="container topbar-inner">
      <Link href="/uae-55">{locale === "ar" ? "الإمارات 55 · أجيال من الطموح ←" : "UAE 55 · 55 Years of Unity. Generations of Ambition. →"}</Link>
      <span><a href="tel:+971542328018" dir="ltr">{locale === "ar" ? "اتصل: 0542328018" : "Call: 0542328018"}</a><i>·</i><a href="https://wa.me/97142322774" dir="ltr" target="_blank" rel="noreferrer">WhatsApp: +971 4 232 2774</a><i>·</i><a href="mailto:info@alaidygroup.com" dir="ltr">info@alaidygroup.com</a></span>
    </div></div>
    <header className="site-header"><div className="container header-inner">
      <Link className="brand" href="/" aria-label="Al Aidy Group"><Image src="/images/brand/logo-blue.png" alt="Al Aidy Group" width={166} height={72} priority /></Link>
      <nav className="desktop-nav" aria-label={locale === "ar" ? "القائمة الرئيسية" : "Main navigation"}>
        <Link href="/">{ui.home}</Link><Link href="/about">{ui.about}</Link>
        <div className="services-menu"><a href="/#services">{ui.services} <span>⌄</span></a>
          <div className="mega-menu">{grouped.map(group => <section key={group.title}><h3>{group.title}</h3>{group.services.map(item => <Link key={item.slug} href={`/services/${item.slug}`}>{item.name}</Link>)}</section>)}</div>
        </div>
        <Link href="/#process">{ui.process}</Link><Link href="/contact">{ui.contact}</Link>
      </nav>
      <div className="header-actions">
        <LanguageSwitch locale={locale} />
        <Link className="button button-orange header-cta" href="/free-consultation">{ui.book}</Link>
      </div>
      <details className="mobile-nav"><summary aria-label={locale === "ar" ? "القائمة" : "Menu"}><span /><span /><span /></summary><nav>
        {[["/", ui.home], ["/about", ui.about], ["/#process", ui.process], ["/contact", ui.contact], ["/free-consultation", ui.book], ["/uae-55", "UAE 55"]].map(([href, label]) => <Link href={href} key={href}>{label}</Link>)}
        {grouped.map(group => <section key={group.title}><h3>{group.title}</h3>{group.services.map(item => <Link key={item.slug} href={`/services/${item.slug}`}>{item.name}</Link>)}</section>)}
        <LanguageSwitch locale={locale} />
      </nav></details>
    </div></header>
  </>
}

function Footer({ locale, content }: { locale: Locale; content: SiteContent }) {
  const ui = content.ui
  return <footer className="site-footer"><div className="container">
    <div className="footer-main">
      <div className="footer-brand"><Link href="/"><Image src="/images/brand/logo-white.png" alt="Al Aidy Group" width={160} height={70} /></Link><p>{ui.ft_d}</p><strong>{ui.slogan}</strong></div>
      <div><h3>{ui.company}</h3><Link href="/">{ui.home}</Link><Link href="/about">{ui.about}</Link><Link href="/contact">{ui.contact}</Link><Link href="/uae-55">{ui.camp_l}</Link></div>
      {[
        { title: ui.fin, services: content.services.filter(item => item.category === "banking-financial") },
        { title: ui.biz, services: content.services.filter(item => item.category === "business-digital") },
      ].map(group => <div key={group.title}><h3>{group.title}</h3>{group.services.map(item => <Link href={`/services/${item.slug}`} key={item.slug}>{item.name}</Link>)}</div>)}
      <div><h3>{ui.contact}</h3><a href="tel:+971542328018" dir="ltr">0542328018</a><a href="mailto:info@alaidygroup.com" dir="ltr">info@alaidygroup.com</a><a href="https://wa.me/97142322774" target="_blank" rel="noreferrer">WhatsApp: +971 4 232 2774</a></div>
    </div>
    <div className="footer-legal"><p>{ui.lic}</p><p>{ui.disc}</p><small>{ui.copy.split(" · ")[0]} · <Link href="/privacy-policy">{getLegalDocument("privacy", locale).title}</Link> · <Link href="/terms-of-use">{getLegalDocument("terms", locale).title}</Link></small></div>
  </div></footer>
}

function Shell({ locale, children }: Props & { children: React.ReactNode }) {
  const content = getSiteContent(locale)
  return <><Header locale={locale} content={content} />{children}<Footer locale={locale} content={content} /><a className="whatsapp-float" href="https://wa.me/97142322774" aria-label="WhatsApp" target="_blank" rel="noreferrer"><svg viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" fill="currentColor"><path d="M16.04 3C8.86 3 3.03 8.82 3.03 16c0 2.3.6 4.54 1.74 6.52L3 29l6.65-1.74A12.97 12.97 0 0 0 16.04 29C23.2 29 29 23.18 29 16S23.2 3 16.04 3Zm0 23.8c-2 0-3.95-.54-5.65-1.55l-.4-.24-3.95 1.03 1.05-3.85-.26-.4A10.76 10.76 0 0 1 5.2 16c0-5.97 4.86-10.82 10.84-10.82 5.96 0 10.8 4.85 10.8 10.82 0 5.96-4.84 10.8-10.8 10.8Zm5.93-8.1c-.33-.16-1.93-.95-2.23-1.06-.3-.11-.52-.16-.73.16-.22.33-.84 1.06-1.03 1.27-.19.22-.38.25-.7.08-.33-.16-1.38-.5-2.62-1.62-.97-.86-1.63-1.93-1.82-2.25-.19-.33-.02-.5.14-.67.15-.14.33-.38.49-.57.16-.19.22-.33.33-.54.1-.22.05-.41-.03-.57-.08-.17-.73-1.77-1-2.42-.27-.64-.54-.55-.73-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71 0 1.6 1.17 3.15 1.33 3.36.16.22 2.3 3.5 5.56 4.91.78.34 1.39.54 1.86.69.78.25 1.5.21 2.06.13.63-.09 1.93-.79 2.2-1.55.28-.76.28-1.41.2-1.55-.09-.14-.3-.22-.63-.38Z"/></svg></a><SiteAnimations /></>
}

function Eyebrow({ children }: { children: string }) { return <p className="eyebrow">{children}</p> }

function CampaignBanner({ locale }: Props) {
  return <Link className="campaign-banner container" href="/uae-55">
    <Image src={locale === "ar" ? "/images/campaign/banner55_ar.png" : "/images/campaign/banner55.png"} alt={locale === "ar" ? "حملة الإمارات 55" : "UAE 55 campaign"} width={1440} height={520} />
    <span className="button button-orange">{getSiteContent(locale).ui.camp}</span>
  </Link>
}

function Banks({ locale, content }: { locale: Locale; content: SiteContent }) {
  return <section className="section section-soft"><div className="container">
    <Eyebrow>{content.ui.ib_e}</Eyebrow><h2>{content.ui.ib_h}</h2>
    <div className="bank-grid">{content.banks.map(bank => <div className="bank-tile" key={bank.id}><Image src={`/images/banks/bank-${bank.id}.png`} alt={bank.name} fill sizes="(max-width: 600px) 45vw, 16vw" /></div>)}</div>
    <p className="disclaimer">{content.ui.ib_p}</p>
  </div></section>
}

function Journey({ locale, content }: { locale: Locale; content: SiteContent }) {
  return <section className="journey" style={{ backgroundImage: `linear-gradient(90deg,rgba(14,42,92,.94),rgba(14,42,92,.12)),url("/images/sections/banner-journey${locale === "ar" ? "-rtl" : ""}.webp")` }}>
    <div className="container journey-copy"><Eyebrow>{content.ui.jr_e}</Eyebrow><h2>{content.ui.jr_h}</h2><p>{content.ui.jr_p}</p><Link className="button button-orange" href="/free-consultation">{content.ui.start}</Link></div>
  </section>
}

function Process({ content }: { content: SiteContent }) {
  const images = ["step-review.png", "step-matching.png", "step-followup.png"]
  const steps = content.services[0].steps
  return <section className="section" id="process"><div className="container">
    <Eyebrow>{content.ui.pr_e}</Eyebrow><h2>{content.ui.pr_h}</h2><p className="section-lead">{content.ui.pr_p}</p>
    <div className="process-grid">{steps.map((step, index) => <article className="process-card" key={step.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{step.title}</h3><p>{step.text}</p><Image src={`/images/sections/${images[index]}`} alt="" width={460} height={360} /></article>)}</div>
  </div></section>
}

function Services({ content }: { content: SiteContent }) {
  return <section className="section services-section" id="services"><div className="container">
    <Eyebrow>{content.ui.sv_e}</Eyebrow><h2>{content.ui.sv_h}</h2><p className="section-lead">{content.ui.sv_p}</p>
    {[["banking-financial", content.ui.fin], ["business-digital", content.ui.biz]].map(([category, title]) => <div className="service-category" key={category}><h3>{title}</h3><div className="service-grid">{content.services.filter(item => item.category === category).map(item => <Link className="service-card" href={`/services/${item.slug}`} key={item.slug}>
      <div className="service-card-copy"><h4>{item.name}</h4><p>{item.cardText}</p><span>{content.ui.more} {content.ui.arrow}</span></div><Image src={item.cardImage} alt="" width={420} height={300} />
    </Link>)}</div></div>)}
    <div className="cta-band"><div><h3>{content.ui.nsure_h}</h3><p>{content.ui.nsure_p}</p></div><Link className="button button-orange" href="/free-consultation">{content.ui.book}</Link></div>
  </div></section>
}

const savedReviews = [
  { name: { en: "Mohamed Mady", ar: "محمد ماضي" }, type: { en: "Mortgage Client", ar: "عميل تمويل عقاري" }, quote: { en: "“Al Aidy Group kept us updated, explained every option clearly, and responded quickly throughout the process.”", ar: "«أبقتنا مجموعة الأيدي على اطلاع بكل جديد، وشرحت جميع الخيارات بوضوح، واستجابت بسرعة طوال الإجراءات.»" } },
  { name: { en: "Hazem Abdel Aleem", ar: "حازم عبد العليم" }, type: { en: "Marketing Client", ar: "عميل خدمات تسويقية" }, quote: { en: "“Al Aidy Marketing Management was honest, professional, and reliable, making the entire experience smooth and trusted.”", ar: "«كانت الأيدي لإدارة التسويق صادقة ومحترفة ويمكن الاعتماد عليها، وجعلت التجربة سلسة وموثوقة بالكامل.»" } },
  { name: { en: "Omario", ar: "عماريو" }, type: { en: "Business Client", ar: "عميل خدمات أعمال" }, quote: { en: "“Al Aidy Group delivered clear communication, professional support, and reliable service that exceeded my expectations.”", ar: "«قدمت مجموعة الأيدي تواصلًا واضحًا ودعمًا احترافيًا وخدمة موثوقة فاقت توقعاتي.»" } },
  { name: { en: "Ivana Jocic", ar: "إيفانا يوتشيتش" }, type: { en: "Refinancing Client", ar: "عميل إعادة تمويل" }, quote: { en: "“Al Aidy Group made the refinancing process clear and smooth, with patient support and professional guidance every step.”", ar: "«جعلت مجموعة الأيدي إعادة التمويل واضحة وسلسة، بدعم صبور وإرشاد احترافي في كل خطوة.»" } },
  { name: { en: "Lilo Sweet", ar: "ليلو سويت" }, type: { en: "Banking Client", ar: "عميل خدمات مصرفية" }, quote: { en: "“Al Aidy Group processed my application quickly, made every step clear, and answered questions promptly.”", ar: "«أنجزت مجموعة الأيدي طلبي بسرعة، ووضحت كل خطوة، وأجابت عن أسئلتي فورًا.»" } },
] as const

function GoogleG() {
  return <svg viewBox="0 0 48 48" width="14" height="14"><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
}

async function GoogleReviews({ locale, content }: { locale: Locale; content: SiteContent }) {
  const profile = process.env.GOOGLE_PROFILE_URL || "https://share.google/XWj5cVf1KHia5WqvE"
  const placeId = process.env.GOOGLE_PLACE_ID
  const apiKey = process.env.GOOGLE_PLACES_API_KEY
  type GoogleReview = { rating?: number; text?: { text?: string }; authorAttribution?: { displayName?: string }; publishTime?: string }
  type PlaceDetails = { rating?: number; userRatingCount?: number; reviews?: GoogleReview[] }
  let place: PlaceDetails | undefined
  if (placeId && apiKey) {
    try {
      const response = await fetch(`https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}?languageCode=${locale}`, {
        headers: { "X-Goog-Api-Key": apiKey, "X-Goog-FieldMask": "rating,userRatingCount,reviews" },
        next: { revalidate: 86400 },
      })
      if (!response.ok) {
        console.error("Google Places request failed", response.status, await response.text())
      } else {
        place = await response.json() as PlaceDetails
      }
    } catch (error) {
      console.error("Google Places request failed", error)
    }
  }
  return <section className="section" id="reviews"><div className="container">
    <Eyebrow>{content.ui.rv_e}</Eyebrow><h2>{content.ui.rv_h}</h2>
    <div className="reviews-summary"><span className="google-word">Google</span>{place?.rating && <strong aria-label={`${place.rating} stars`}>{"★".repeat(Math.max(0, Math.min(5, Math.round(place.rating))))}</strong>}<span>{place?.rating ? `${place.rating} ${content.ui.rv_rating}` : content.ui.rv_count}{place?.userRatingCount ? ` · ${place.userRatingCount}` : ""}</span></div>
    {place?.reviews?.length ? <div className="review-skeletons">{place.reviews.slice(0, 3).map((review, index) => <article className="review-skeleton" key={`${review.authorAttribution?.displayName ?? "review"}-${index}`}><span>{review.authorAttribution?.displayName ?? "Google reviewer"}</span><div aria-label={review.rating ? `${review.rating} stars` : undefined}>{"★".repeat(Math.max(0, Math.min(5, Math.round(review.rating ?? 0))))}</div><p>{review.text?.text}</p><small>{review.publishTime ? new Date(review.publishTime).toLocaleDateString(locale) : ""} · {content.ui.live}</small></article>)}</div> : <div className="review-track">{savedReviews.map(review => <article className="review-card" key={review.name.en}><div className="review-stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>{review.quote[locale]}</blockquote><footer><span className="review-avatar" aria-hidden="true">{Array.from(review.name[locale])[0]}<i><GoogleG /></i></span><div><h3>{review.name[locale]}</h3><p>{review.type[locale]}</p></div></footer></article>)}</div>}
    <div className="review-actions"><a className="button button-outline" href={profile} target="_blank" rel="noreferrer">{content.ui.rv_all}</a>{placeId && <a className="button button-orange" href={`https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`} target="_blank" rel="noreferrer">{content.ui.rv_leave}</a>}</div>
  </div></section>
}

function FAQ({ locale, content }: { locale: Locale; content: SiteContent }) {
  return <section className="section section-soft"><div className="container faq-layout"><div><Eyebrow>{content.ui.fq_e}</Eyebrow><h2>{content.ui.fq_h}</h2><p>{content.ui.fq_p}</p><Link className="button button-orange" href="/contact">{content.ui.contact}</Link></div>
    <div>{content.faq.map((item, index) => <details className="faq-item" open={index === 0} key={item.q}><summary>{item.q}</summary>{item.a ? <p>{item.a}</p> : (/* TODO: Add a verified answer before publishing. */ null)}</details>)}</div>
  </div></section>
}

function ClosingCTA({ locale, content }: { locale: Locale; content: SiteContent }) {
  return <section className="closing-cta" style={{ backgroundImage: `linear-gradient(90deg,rgba(14,42,92,.82),rgba(14,42,92,.25)),url("/images/sections/cta-steps${locale === "ar" ? "-rtl" : ""}.webp")` }}>
    <div className="container"><Eyebrow>{content.ui.fn_e}</Eyebrow><h2>{content.ui.fn_h}</h2><p>{content.ui.fn_p}</p><div className="button-row"><Link className="button button-orange" href="/free-consultation">{content.ui.book}</Link><a className="button button-glass" href="https://wa.me/97142322774">{content.ui.wa}</a></div></div>
  </section>
}

function ContactBlock({ content }: { content: SiteContent }) {
  return <section className="section"><div className="container contact-layout"><div><Eyebrow>{content.ui.ct_e}</Eyebrow><h2>{content.ui.ct_h}</h2><p>{content.ui.ct_p}</p><div className="contact-list">
    <p><strong>{content.ui.office}</strong><br />{content.ui.addr}</p><p><strong>{content.ui.phone}</strong><br /><a href="tel:+971542328018" dir="ltr">0542328018</a> · <a href="https://wa.me/97142322774">WhatsApp: +971 4 232 2774</a></p><p><strong>{content.ui.email}</strong><br /><a href="mailto:info@alaidygroup.com" dir="ltr">info@alaidygroup.com</a></p>
  </div></div><Image className="contact-image" src="/images/sections/contact-pin.png" alt={content.ui.addr} width={900} height={650} /></div></section>
}

export function HomePage({ locale }: Props) {
  const content = getSiteContent(locale)
  const ui = content.ui
  return <Shell locale={locale}><main>
    <section className="hero"><HeroSlider locale={locale} labels={ui.heroSlides} /><div className="container hero-content"><span className="hero-badge">{ui.badge}</span><p className="hero-tag">{ui.tag}</p><h1>{richText(ui.h1)}</h1><p className="hero-lead">{ui.hp}</p><div className="button-row"><Link className="button button-orange" href="/free-consultation">{ui.book}</Link><a className="button button-glass" href="#services">{ui.explore}</a></div></div></section>
    <div className="container trust-bar">{[[ "16+", ui.s1], ["18+", ui.s2], ["400+", ui.s3]].map(([num, label]) => <div key={num}><strong>{num}</strong><span>{label}</span></div>)}</div>
    <CampaignBanner locale={locale} />
    <section className="section"><div className="container about-layout"><Image className="about-image" src="/images/sections/about-network.png" alt={ui.ab_h} width={760} height={960} /><div><Eyebrow>{ui.ab_e}</Eyebrow><h2>{richText(ui.ab_h)}</h2><p>{ui.ab_p}</p><div className="feature-list">{ui.features.map(item => <article key={item.title}><span>✓</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>)}</div></div></div></section>
    <Banks locale={locale} content={content} /><Journey locale={locale} content={content} /><Process content={content} /><Services content={content} /><GoogleReviews locale={locale} content={content} /><FAQ locale={locale} content={content} /><ClosingCTA locale={locale} content={content} /><ContactBlock content={content} />
  </main></Shell>
}

export function ServicePage({ locale, slug }: Props & { slug: string }) {
  const content = getSiteContent(locale)
  const service = content.services.find(item => item.slug === slug)
  if (!service) return <Shell locale={locale}><main className="section container"><h1>404</h1><Link href="/">{content.ui.home}</Link></main></Shell>
  return <Shell locale={locale}><main>
    <section className="service-hero"><div className="container service-hero-inner"><div><p className="breadcrumbs"><Link href="/">{content.ui.home}</Link> / <Link href="/#services">{content.ui.crumb_s}</Link> / {service.name}</p><Eyebrow>{service.category === "banking-financial" ? content.ui.fin : content.ui.biz}</Eyebrow><h1>{richText(service.heroTitle)}</h1><p>{service.heroSubtitle}</p><Link className="button button-orange" href="/free-consultation">{content.ui.book}</Link></div><Image src={service.heroImage} alt="" width={760} height={600} priority /></div></section>
    <section className="section"><div className="container"><Eyebrow>{content.ui.overview}</Eyebrow><h2>{service.name}</h2><p className="narrow-copy">{service.overview}</p>{service.showFinanceDisclaimer && <p className="finance-disclaimer">{content.ui.disc}</p>}</div></section>
    <section className="section section-soft"><div className="container"><h2>{content.ui.help}</h2><div className="help-grid">{service.items.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div><p className="licence-note">{service.licenceNote}</p></div></section>
    <section className="section"><div className="container"><Eyebrow>{content.ui.pr_e}</Eyebrow><h2>{content.ui.pr_h}</h2><div className="help-grid">{service.steps.map((item, index) => <article key={item.title}><span>{String(index + 1).padStart(2, "0")}</span><h3>{item.title}</h3><p>{item.text}</p></article>)}</div></div></section>
    {service.wideBanner && <div className="service-banner"><Image src={service.wideBanner} alt="" fill sizes="100vw" /></div>}
    <ClosingCTA locale={locale} content={content} />
  </main></Shell>
}

export function AboutPage({ locale }: Props) {
  const content = getSiteContent(locale)
  return <Shell locale={locale}><main><section className="page-hero"><div className="container"><Eyebrow>{content.about.st_e}</Eyebrow><h1>{richText(content.about.h1)}</h1><p>{content.about.p}</p></div></section>
    <div className="container trust-bar">{[["16+", content.ui.s1], ["18+", content.ui.s2], ["400+", content.ui.s3]].map(([num, label]) => <div key={num}><strong>{num}</strong><span>{label}</span></div>)}</div>
    <section className="section"><div className="container about-layout"><Image className="about-image" src="/images/sections/about-network.png" alt={content.about.st_h} width={760} height={960} /><div><Eyebrow>{content.about.st_e}</Eyebrow><h2>{content.about.st_h}</h2><p>{content.about.st_p1}</p><p>{content.about.st_p2}</p></div></div></section>
    <section className="section section-soft"><div className="container"><Eyebrow>{content.about.why_e}</Eyebrow><h2>{content.about.why_h}</h2><div className="help-grid">{content.ui.features.map((feature, index) => <article key={feature.title}><span>0{index + 1}</span><h3>{feature.title}</h3><p>{feature.text}</p></article>)}</div></div></section>
    <section className="section"><div className="container"><Eyebrow>{content.about.gr_e}</Eyebrow><h2>{content.about.gr_h}</h2><div className="company-grid">{content.companies.map(company => <article key={company.name}><small>{company.label}</small><h3>{company.name}</h3><ul>{company.activities.map(activity => <li key={activity}>{activity}</li>)}</ul></article>)}</div></div></section>
    <Banks locale={locale} content={content} /><Journey locale={locale} content={content} /><ClosingCTA locale={locale} content={content} /></main></Shell>
}

export function ConsultationPage({ locale, contact = false }: Props & { contact?: boolean }) {
  const content = getSiteContent(locale)
  return <Shell locale={locale}><main>
    <section className="page-hero consultation-page-hero" style={{ backgroundImage: `linear-gradient(90deg,rgba(14,42,92,.9),rgba(14,42,92,.15)),url("/images/sections/cta-steps${locale === "ar" ? "-rtl" : ""}.webp")` }}><div className="container"><Eyebrow>{contact ? content.ui.ct_e : content.freeConsultation.next_e}</Eyebrow><h1>{contact ? content.ui.ct_h : richText(content.freeConsultation.h1)}</h1><p>{contact ? content.ui.ct_p : content.freeConsultation.p}</p></div></section>
    {contact && <ContactBlock content={content} />}
    {!contact && <section className="section"><div className="container form-layout"><div><Eyebrow>{content.freeConsultation.next_e}</Eyebrow><h2>{content.freeConsultation.next_h}</h2><ol className="numbered-steps">{content.freeConsultation.s.map((step, index) => <li key={step}><span>0{index + 1}</span>{step}</li>)}</ol><p className="disclaimer">{content.ui.disc}</p></div><LeadForm content={content} locale={locale} /></div></section>}
    {contact && <section className="section section-soft"><div className="container contact-form-layout"><div><Eyebrow>{content.freeConsultation.msg}</Eyebrow><h2>{content.freeConsultation.send}</h2></div><LeadForm content={content} locale={locale} /></div></section>}
    {contact && <section className="section map-section"><div className="container"><h2>{content.freeConsultation.map}</h2><iframe title={content.freeConsultation.map} src="https://maps.google.com/maps?q=Westburry%20Tower-1%2C%20Dubai&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div></section>}
  </main></Shell>
}

export function CampaignPage({ locale }: Props) {
  const content = getSiteContent(locale)
  const c = content.uae55
  const titles = locale === "ar" ? ["حلول الرهن العقاري", "التمويل الشخصي", "تمويل الأعمال", "الخدمات المصرفية للأعمال", "البطاقات الائتمانية"] : ["Mortgage Solutions", "Personal Finance", "Business Finance", "Business Banking", "Credit Cards"]
  const campaignServices = [content.services[2], content.services[3], content.services[1], content.services[0], content.services[4]]
  return <Shell locale={locale}><main>
    <section className="campaign-hero">
      <div className="campaign-art container">
        <Image src="/images/campaign/lp-unity55.png" alt="UAE 55 campaign" width={1800} height={1000} priority />
        <div className="campaign-copy"><Eyebrow>UAE 55</Eyebrow><h1>{richText(c.h1)}</h1><p>{c.p}</p><Link className="button button-orange" href="/free-consultation">{content.ui.book}</Link></div>
        <div className="campaign-hotspots">{campaignServices.map((service, index) => <Link aria-label={titles[index]} key={service.slug} href={`/services/${service.slug}`}>{titles[index]}</Link>)}</div>
        <div className="campaign-mobile-links">{campaignServices.map((service, index) => <Link key={service.slug} href={`/services/${service.slug}`}>{titles[index]}</Link>)}</div>
      </div>
    </section>
    <section className="section section-soft"><div className="container"><Eyebrow>{c.why_e}</Eyebrow><h2>{c.why_h}</h2><p>{c.why_p}</p><div className="service-grid campaign-service-grid">{campaignServices.map(service => <Link className="service-card" href={`/services/${service.slug}`} key={service.slug}><div className="service-card-copy"><h4>{service.name}</h4><p>{service.cardText}</p><span>{content.ui.more} {content.ui.arrow}</span></div><Image src={service.cardImage} alt="" width={420} height={300} /></Link>)}</div></div></section>
    <section className="section"><div className="container form-layout"><div><Eyebrow>{c.bk_e}</Eyebrow><h2>{c.bk_h}</h2><p>{c.bk_p}</p></div><LeadForm content={content} locale={locale} /></div></section>
    <p className="container disclaimer">{content.ui.disc}</p>
  </main></Shell>
}

export function LegalPage({ locale, kind }: Props & { kind: "privacy" | "terms" }) {
  const doc = getLegalDocument(kind, locale)
  return <Shell locale={locale}><main>
    <section className="page-hero"><div className="container"><Eyebrow>{doc.updated}</Eyebrow><h1>{doc.title}</h1><p>{doc.intro}</p></div></section>
    <section className="section"><div className="container"><div className="legal-body">{doc.sections.map(section => <section key={section.title}>
      <h2>{section.title}</h2>
      {section.paragraphs?.map(text => <p key={text}>{text}</p>)}
      {section.list && <ul>{section.list.map(item => <li key={item}>{item}</li>)}</ul>}
      {section.after?.map(text => <p key={text}>{text}</p>)}
    </section>)}</div></div></section>
  </main></Shell>
}
