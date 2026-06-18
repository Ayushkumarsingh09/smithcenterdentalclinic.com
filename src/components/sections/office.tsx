"use client";

import { useState } from "react";
import Image from "next/image";
import { FadeIn } from "@/components/ui/fade-in";
import { officePhotos } from "@/lib/data";

export function OfficeSection() {
  const [selected, setSelected] = useState(0);

  return (
    <section id="office" className="section-padding bg-warm-glow">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Inside Our Office
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
              A Space Designed for Your Comfort
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Take a look inside our modern, clean, and welcoming dental office.
              We want you to feel at ease before you even walk through the door.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-primary/10 mb-6 aspect-[16/9] sm:aspect-[21/9]">
            <Image
              src={officePhotos[selected].src}
              alt={officePhotos[selected].alt}
              fill
              className="object-cover transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-foreground/50 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6">
              <p className="text-white text-xl font-display font-semibold">
                {officePhotos[selected].label}
              </p>
            </div>
          </div>
        </FadeIn>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {officePhotos.map((photo, i) => (
            <FadeIn key={photo.src} delay={i * 0.05}>
              <button
                onClick={() => setSelected(i)}
                className={`relative aspect-[4/3] rounded-xl overflow-hidden transition-all duration-300 ${
                  selected === i
                    ? "ring-2 ring-primary ring-offset-2 scale-105"
                    : "opacity-70 hover:opacity-100"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  className="object-cover"
                />
              </button>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
