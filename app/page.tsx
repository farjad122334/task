import { ContactSection, FinalCta, Footer } from "./components/contact-footer";
import { GlobalOperations } from "./components/global-operations";
import { HomeIntro } from "./components/home-intro";
import { FaqSection, CoverageTicker, TestimonialsSection } from "./components/home-support-sections";
import { SiteHeader } from "./components/site-header";
import { TradeExpertise } from "./components/trade-expertise";
import { WhoWeAre } from "./components/who-we-are";
import { Difference, WhoWeServe } from "./components/who-we-serve";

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
