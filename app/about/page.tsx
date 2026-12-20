import { getLocale } from "../_lib/locale"
import { AboutPage } from "../_components/SitePages"

export default async function Route() {
  return <AboutPage locale={await getLocale()} />
}
