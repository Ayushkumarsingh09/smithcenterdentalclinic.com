import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { HeroSection } from "@/components/sections/hero";
import { TrustSection } from "@/components/sections/trust";
import { TeamSection } from "@/components/sections/team";
import { ServicesSection } from "@/components/sections/services";
import { TestimonialsSection } from "@/components/sections/testimonials";
import { OfficeSection } from "@/components/sections/office";
import { WhyChooseSection } from "@/components/sections/why-choose";
import { PatientJourneySection } from "@/components/sections/patient-journey";
import { InsuranceSection } from "@/components/sections/insurance";
import { LocationSection } from "@/components/sections/location";
import { ContactCTA } from "@/components/sections/contact-cta";
import { StickyActions } from "@/components/features/sticky-actions";

export default function Home() {
  return (
    <>
      <Header />
      <main className="pb-16 sm:pb-0">
        <HeroSection />
        <TrustSection />
        <TeamSection />
        <ServicesSection />
        <TestimonialsSection />
        <OfficeSection />
        <WhyChooseSection />
        <PatientJourneySection />
        <InsuranceSection />
        <LocationSection />
        <ContactCTA />
      </main>
      <Footer />
      <StickyActions />
    </>
  );
}
