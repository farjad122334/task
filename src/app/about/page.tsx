import type { Metadata } from "next";
import { SiteHeader } from "../../components/layout/site-header";
import { AboutIntro } from "../../components/about/about-intro";
import { AboutJourney } from "../../components/about/about-journey";
import { AboutLeadership } from "../../components/about/about-leadership";
import { AboutValues } from "../../components/about/about-values";
import { PurposeDirection } from "../../components/about/purpose-direction";
import { WhereWeOperate } from "../../components/about/where-we-operate";
import { WhyWorkWithUs } from "../../components/about/why-work-with-us";
import { FinalCta, Footer } from "../../components/home/contact-footer";

export const metadata: Metadata = {
  title: "About Us | 3QNextGen",
  description: "Learn more about 3QNextGen and its global trade services.",
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <AboutIntro />
        <PurposeDirection />
        <AboutValues />
        <AboutJourney />
        <WhereWeOperate />
        <WhyWorkWithUs />
        <AboutLeadership />
        <FinalCta />
      </main>
      <Footer />
    </>
  );
}
