import { HomeView } from "@/components/solar/home/HomeView";
import { SiteShell } from "@/components/solar/Chrome";
import { useI18n } from "@/lib/i18n";
import { Seo } from "@/lib/seo";

export default function HomePage() {
  const { lang } = useI18n();
  const title =
    lang === "hi"
      ? "Solar Company in Kanpur | रूफटॉप सोलर | Mamta Green Infra Energy"
      : "Solar Company in Kanpur | Rooftop Solar | Mamta Green Infra Energy";
  const description =
    lang === "hi"
      ? "Mamta Green Infra Energy, Barra, Kanpur — घर, दुकान और business के लिए rooftop solar, grid-tie और hybrid inverter, battery, subsidy guidance और installation assistance।"
      : "Mamta Green Infra Energy in Barra, Kanpur — rooftop solar, grid-tie and hybrid inverters, batteries, subsidy guidance and installation assistance for homes and businesses.";
  return (
    <SiteShell>
      <Seo title={title} description={description} path="/" />
      <HomeView />
    </SiteShell>
  );
}
