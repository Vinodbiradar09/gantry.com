import { CodeShowcase } from "@/components/marketing/code-showcase";
import { CompareTable } from "@/components/marketing/compare-table";
import { FinalCta } from "@/components/marketing/cta";
import { Faq } from "@/components/marketing/faq";
import { FeatureBento } from "@/components/marketing/feature-bento";
import { FeatureTrio } from "@/components/marketing/feature-trio";
import { Hero } from "@/components/marketing/hero";
import { HowItWorks } from "@/components/marketing/how-it-works";
import { Integrations } from "@/components/marketing/integrations";
import { LogoCloud } from "@/components/marketing/logo-cloud";
import { PricingPreview } from "@/components/marketing/pricing-preview";
import { Testimonials } from "@/components/marketing/testimonials";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoCloud />
      <FeatureBento />
      <FeatureTrio />
      <CodeShowcase />
      <HowItWorks />
      <Testimonials />
      <CompareTable />
      <Integrations />
      <PricingPreview />
      <Faq />
      <FinalCta />
    </>
  );
}
