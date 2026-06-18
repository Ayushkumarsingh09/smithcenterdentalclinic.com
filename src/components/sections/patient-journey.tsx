import {
  Calendar,
  Building2,
  Stethoscope,
  Smile,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { patientJourney } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  calendar: Calendar,
  building: Building2,
  stethoscope: Stethoscope,
  smile: Smile,
};

export function PatientJourneySection() {
  return (
    <section className="section-padding bg-warm-glow">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Your Visit
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
              Your Patient Journey
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From your first call to your confident smile — here&apos;s what to
              expect when you visit us.
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          <div className="hidden lg:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-gradient-to-r from-primary/20 via-primary/40 to-primary/20" />

          {patientJourney.map((step, i) => {
            const Icon = iconMap[step.icon] || Calendar;
            return (
              <FadeIn key={step.title} delay={i * 0.12}>
                <div className="text-center relative">
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary text-white shadow-lg shadow-primary/25 mb-6 relative z-10 mx-auto">
                    <Icon className="h-7 w-7" />
                  </div>
                  <div className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-secondary text-secondary-foreground text-sm font-bold mb-4">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-display font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed max-w-xs mx-auto">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
