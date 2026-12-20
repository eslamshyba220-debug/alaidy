import { getLocale } from "../_lib/locale"
import { ConsultationPage } from "../_components/SitePages"

export default async function Route() {
  return <ConsultationPage locale={await getLocale()} contact />
}
