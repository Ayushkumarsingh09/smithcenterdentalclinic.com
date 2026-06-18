import { Users, Award, Stethoscope, Heart } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { trustStats } from "@/lib/data";

const icons = [Award, Users, Stethoscope, Heart];

export function TrustSection() {
  return (
    <section className="section-padding bg-background relative -mt-12 z-10">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-14">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Why Patients Trust Us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground">
              A Practice Built on{" "}
              <span className="gradient-text">Trust & Care</span>
            </h2>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trustStats.map((stat, i) => {
            const Icon = icons[i];
            return (
              <FadeIn key={stat.label} delay={i * 0.1}>
                <div className="card-premium p-8 text-center h-full bg-white">
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-accent text-primary mb-5">
                    <Icon className="h-7 w-7" />
                  </div>
                  <p className="text-3xl sm:text-4xl font-display font-semibold text-primary mb-2">
                    {stat.value}
                  </p>
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {stat.label}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {stat.description}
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
