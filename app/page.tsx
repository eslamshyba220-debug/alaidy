import { getLocale } from "./_lib/locale"
import { HomePage } from "./_components/SitePages"

export default async function Route() {
  return <HomePage locale={await getLocale()} />
}
