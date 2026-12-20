import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { getLocale } from "../../_lib/locale"
import { getSiteContent } from "../../_lib/site-content"
import { ServicePage } from "../../_components/SitePages"

export function generateStaticParams() {
  return getSiteContent("en").services.map(service => ({ slug: service.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const content = getSiteContent(await getLocale())
  const service = content.services.find(item => item.slug === slug)
  return service ? {
    title: `${service.name} | Al Aidy Group`,
    description: service.heroSubtitle,
    openGraph: { images: [service.heroImage] },
    alternates: { languages: { en: `/en/services/${slug}`, ar: `/ar/services/${slug}` } },
  } : { title: "Service not found" }
}

export default async function Route({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  if (!getSiteContent("en").services.some(service => service.slug === slug)) notFound()
  return <ServicePage locale={await getLocale()} slug={slug} />
}
