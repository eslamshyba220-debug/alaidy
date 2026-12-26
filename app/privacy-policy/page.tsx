import type { Metadata } from "next"
import { getLocale } from "../_lib/locale"
import { getLegalDocument } from "../_lib/legal"
import { LegalPage } from "../_components/SitePages"

export async function generateMetadata(): Promise<Metadata> {
  const locale = await getLocale()
  return { title: `${getLegalDocument("privacy", locale).title} | Al Aidy Group` }
}

export default async function Route() {
  return <LegalPage locale={await getLocale()} kind="privacy" />
}
