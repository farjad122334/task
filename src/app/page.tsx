import { SiteHeader } from "../components/layout/site-header";
import { ContactSection, FinalCta, Footer } from "../components/home/contact-footer";
import { GlobalOperations } from "../components/home/global-operations";
import { HomeIntro } from "../components/home/home-intro";
import {
  CoverageTicker,
  FaqSection,
  TestimonialsSection,
} from "../components/home/home-support-sections";
import { TradeExpertise } from "../components/home/trade-expertise";
import { WhoWeAre } from "../components/home/who-we-are";
import { Difference, WhoWeServe } from "../components/home/who-we-serve";

export default function Home() {
  return (
    <main>
      <SiteHeader />
      <HomeIntro />
      <WhoWeAre />
      <WhoWeServe />
      <Difference />
      <GlobalOperations />
      <TradeExpertise />
      <FaqSection />
      <CoverageTicker />
      <TestimonialsSection />
      <ContactSection />
      <FinalCta />
      <Footer />
    </main>
  );
}
