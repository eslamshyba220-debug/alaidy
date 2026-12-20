import { getLocale } from "../_lib/locale"
import { CampaignPage } from "../_components/SitePages"

export default async function Route() {
  return <CampaignPage locale={await getLocale()} />
}
