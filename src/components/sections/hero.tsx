"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Phone, Star, Shield, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/fade-in";
import { clinic, testimonials } from "@/lib/data";

const heroImages = [
  "/images/hero/banner1.jpg",
  "/images/hero/banner2.jpg",
  "/images/hero/banner3.jpg",
];

export function HeroSection() {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const featuredReview = testimonials[0];

  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      <div className="absolute inset-0">
        {heroImages.map((src, i) => (
          <Image
            key={src}
            src={src}
            alt="Smith Center Dental Clinic"
            fill
            className={`object-cover transition-opacity duration-1000 ${
              i === currentImage ? "opacity-100" : "opacity-0"
            }`}
            priority={i === 0}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/85 via-foreground/70 to-foreground/40" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
      </div>

      <div className="container-custom relative z-10 pt-12 pb-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium mb-6 text-white">
                <Heart className="h-4 w-4 text-secondary" />
                Family Dentistry in Smith Center, KS
              </div>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-display font-semibold text-white leading-[1.1] mb-6">
                Personalized Dental Care{" "}
                <span className="text-secondary">You Can Trust</span>
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <p className="text-lg sm:text-xl text-white/85 leading-relaxed mb-8 max-w-xl">
                {clinic.tagline}. Dr. Birkestrand, Dr. Sexton, and our caring
                team are here for your whole family — from routine checkups to
                complete smile makeovers.
              </p>
            </FadeIn>

            <FadeIn delay={0.3}>
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <Link href="#contact">
                  <Button size="lg" variant="white" className="w-full sm:w-auto gap-2 group">
                    Schedule Appointment
                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
                <a href={clinic.phoneHref}>
                  <Button
                    size="lg"
                    variant="outline"
                    className="w-full sm:w-auto gap-2 border-white/30 text-white hover:bg-white/10 hover:border-white/50"
                  >
                    <Phone className="h-5 w-5" />
                    {clinic.phone}
                  </Button>
                </a>
              </div>
            </FadeIn>

            <FadeIn delay={0.4}>
              <div className="flex flex-wrap gap-4">
                {[
                  { icon: Shield, label: "Trusted Local Care" },
                  { icon: Star, label: "5-Star Reviews" },
                  { icon: Heart, label: "Family Focused" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl glass text-white text-sm"
                  >
                    <Icon className="h-4 w-4 text-secondary" />
                    {label}
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>

          <FadeIn delay={0.3} direction="left" className="hidden lg:block">
            <div className="relative ml-auto max-w-md">
              <div className="glass rounded-3xl p-8 shadow-2xl">
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className="h-5 w-5 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <p className="text-white text-lg leading-relaxed mb-4 italic">
                  &ldquo;{featuredReview.quote.slice(0, 120)}...&rdquo;
                </p>
                <p className="text-secondary font-semibold">
                  — {featuredReview.author}
                </p>
                <p className="text-white/60 text-sm mt-2">Verified Patient</p>
              </div>

              <div className="absolute -bottom-4 -left-4 glass rounded-2xl px-5 py-3 shadow-xl">
                <p className="text-2xl font-display font-semibold text-white">
                  Tue & Thu
                </p>
                <p className="text-white/70 text-sm">9 AM – 3 PM</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
}
