import { Shield, CheckCircle } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { insuranceProviders, insuranceNote } from "@/lib/data";

export function InsuranceSection() {
  return (
    <section id="insurance" className="section-padding bg-background">
      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <FadeIn>
            <div>
              <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
                Insurance & Payment
              </p>
              <h2 className="text-3xl sm:text-4xl font-display font-semibold text-foreground mb-4">
                We Work With Your Insurance
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6">
                {insuranceNote}
              </p>
              <div className="flex items-start gap-3 p-4 rounded-xl bg-accent">
                <Shield className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <p className="text-sm text-muted-foreground">
                  We are currently PPO providers with the insurance companies
                  listed. United Health Care coverage may vary — please check
                  with us first.
                </p>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="card-premium p-8 bg-white">
              <h3 className="text-lg font-display font-semibold text-foreground mb-6 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-primary" />
                Accepted Insurance Providers
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {insuranceProviders.map((provider) => (
                  <div
                    key={provider}
                    className="flex items-center gap-2 px-4 py-3 rounded-xl bg-accent/50 text-sm font-medium text-foreground"
                  >
                    <div className="w-2 h-2 rounded-full bg-primary shrink-0" />
                    {provider}
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
