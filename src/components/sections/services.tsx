import Image from "next/image";
import Link from "next/link";
import {
  Users,
  Shield,
  Sparkles,
  Heart,
  Siren,
  ArrowRight,
} from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { services } from "@/lib/data";

const iconMap: Record<string, React.ElementType> = {
  users: Users,
  shield: Shield,
  sparkles: Sparkles,
  heart: Heart,
  siren: Siren,
};

export function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-background">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Our Services
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
              Care for Every Smile
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              From routine checkups to complete smile makeovers, we offer a
              wide variety of procedures uniquely fit to your needs.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Heart;
            return (
              <FadeIn key={service.title} delay={i * 0.08}>
                <div className="card-premium overflow-hidden bg-white group h-full">
                  <div className="relative h-48 overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <div className="inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white/90 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>

        <FadeIn className="text-center mt-12">
          <Link href="#contact">
            <Button size="lg" className="gap-2 group">
              Discuss Your Care
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
