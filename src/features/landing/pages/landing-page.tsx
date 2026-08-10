import {
  FeatureBento,
  ProcessSection,
  TrustStrip,
} from "@/features/landing/components/landing-features"
import {
  FaqSection,
  FinalCta,
  LandingFooter,
  RolesSection,
} from "@/features/landing/components/landing-final"
import { LandingHeader } from "@/features/landing/components/landing-header"
import { LandingHero } from "@/features/landing/components/landing-hero"

export function LandingPage() {
  return (
    <div className="min-h-dvh overflow-x-hidden bg-[var(--paper)]">
      <LandingHeader />
      <main>
        <LandingHero />
        <TrustStrip />
        <FeatureBento />
        <ProcessSection />
        <RolesSection />
        <FaqSection />
        <FinalCta />
      </main>
      <LandingFooter />
    </div>
  )
}

