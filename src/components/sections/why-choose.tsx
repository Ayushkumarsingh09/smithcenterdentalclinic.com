import {
  HeartHandshake,
  UserCheck,
  Stethoscope,
  Award,
  Home,
  MapPin,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { whyChooseUs } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  "heart-handshake": HeartHandshake,
  "user-check": UserCheck,
  stethoscope: Stethoscope,
  award: Award,
  home: Home,
  "map-pin": MapPin,
};

export function WhyChooseSection() {
  return (
    <section className="section-padding bg-background">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Why Choose Us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
              Why Families Choose Smith Center Dental Clinic
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We combine small-town warmth with modern dental care — because you
              deserve a practice that treats you like family.
            </p>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChooseUs.map((item, i) => {
            const Icon = iconMap[item.icon] || HeartHandshake;
            return (
              <FadeIn key={item.title} delay={i * 0.08}>
                <div className="card-premium p-8 bg-white h-full group">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary/10 text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-foreground mb-3">
                    {item.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.description}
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
