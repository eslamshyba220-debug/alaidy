import type { ReactNode } from "react"
import "./site.css"
import { getLocale } from "./_lib/locale"

const brandImage = "/images/brand/logo-blue.png"

export async function generateMetadata() {
  const locale = await getLocale()
  const title = locale === "ar"
    ? "مجموعة الأيدي | حلول الأعمال والخدمات المصرفية والتمويل في الإمارات"
    : "Al Aidy Group | Business, Banking & Finance Support UAE"
  const description = locale === "ar"
    ? "مجموعة الأيدي في دبي: تأسيس الشركات، فتح الحسابات البنكية، تمويل الأعمال، القروض الشخصية، الرهن العقاري والبطاقات الائتمانية عبر أكثر من 18 بنكاً في الإمارات. احجز استشارتك المجانية."
    : "Al Aidy Group in Dubai supports business setup, bank account applications, business finance, personal loans, mortgages, and credit cards across 18+ UAE banks."

  return {
    title,
    description,
    openGraph: { title, description, url: "https://www.alaidygroup.com", images: [brandImage], type: "website" },
    icons: { icon: brandImage },
    metadataBase: new URL("https://www.alaidygroup.com"),
    alternates: { languages: { en: "/en", ar: "/ar" } },
  }
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await getLocale()
  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <meta name="business-profile-verification" content="4d3TCVurMe6cIPNSGPzbXLfNCQCtsC2jic9eorL0Bxg" />
      </head>
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          name: "Al Aidy Group",
          url: "https://www.alaidygroup.com",
          email: "info@alaidygroup.com",
          telephone: "+97142322774",
          address: { "@type": "PostalAddress", streetAddress: "Office 303-275, Westburry Tower-1", addressLocality: "Dubai", addressCountry: "AE" },
        }).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  )
}
