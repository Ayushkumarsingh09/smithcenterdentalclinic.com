import Link from "next/link";
import { Phone, Calendar, ArrowRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/data";

export function ContactCTA() {
  return (
    <section className="relative py-24 md:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-[#3d8b7a] to-primary" />
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container-custom relative z-10 text-center">
        <FadeIn>
          <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-4">
            Take the First Step
          </p>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-display font-semibold text-white mb-6 leading-tight">
            Ready To Love Your Smile?
          </h2>
          <p className="text-white/80 text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Your journey to a healthier, more confident smile starts with a
            simple conversation. We&apos;d love to welcome you to our Smith
            Center family.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="#contact">
              <Button size="lg" variant="white" className="w-full sm:w-auto gap-2 group">
                <Calendar className="h-5 w-5" />
                Schedule Your Visit Today
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <a href={clinic.phoneHref}>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto gap-2 border-white/30 text-white hover:bg-white/10"
              >
                <Phone className="h-5 w-5" />
                Call {clinic.phone}
              </Button>
            </a>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
