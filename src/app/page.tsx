import { SiteFooter } from "@/components/site-footer"
import { HeroSection } from "./_components/section-hero"
import { DifferenceSection } from "./_components/section-difference"
import { PricingSection } from "./_components/section-pricing"
import { HowItWorksSection } from "./_components/section-how-it-works"
import { FinalCTASection } from "./_components/section-final-cta"
import { LandingHeader } from "./_components/landing-header"
import { Metadata } from "next"
import { siteFooterLinks } from "@/lib/links"
import { PhilosophySection } from "./_components/section-philosophy"


const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Verori",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description: "Delivery documentation tool for freelancers. A secure client portal that generates timestamped records of when work was shared, viewed, and approved.",
  url: "https://verori.app",
};

export const metadata: Metadata = {
  alternates: {
    canonical: "https://verori.app/"
  },
}


export default function LandingPage() {
  return (
    <div className="texture-overlay flex min-h-screen flex-col bg-zinc-50 antialiased dark:bg-zinc-950">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <LandingHeader />
      <main className="flex w-full flex-1 flex-col">
        <HeroSection />
        <DifferenceSection />
        <PhilosophySection />
        <PricingSection />
        <HowItWorksSection />
        <FinalCTASection />
      </main>

      <SiteFooter links={siteFooterLinks} />
    </div>
  )
}
