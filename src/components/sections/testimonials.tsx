"use client";

import { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  const [active, setActive] = useState(0);

  const next = () => setActive((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setActive((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="reviews" className="section-padding bg-primary text-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-3xl" />

      <div className="container-custom relative z-10">
        <FadeIn>
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Patient Stories
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold mb-4">
              What Our Patients Say
            </h2>
            <p className="text-white/75 text-lg leading-relaxed">
              We believe our patients are the best judges of the quality and
              service of our dentistry.
            </p>
          </div>
        </FadeIn>

        <FadeIn>
          <div className="max-w-4xl mx-auto">
            <div className="relative bg-white/10 backdrop-blur-sm rounded-3xl p-8 sm:p-12 border border-white/10">
              <Quote className="h-12 w-12 text-secondary/40 mb-6" />

              <div className="min-h-[160px] flex items-center">
                <p className="text-xl sm:text-2xl leading-relaxed text-white/95 font-light italic">
                  &ldquo;{testimonials[active].quote}&rdquo;
                </p>
              </div>

              <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/10">
                <div>
                  <div className="flex items-center gap-1 mb-2">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-secondary text-secondary"
                      />
                    ))}
                  </div>
                  <p className="font-semibold text-secondary">
                    {testimonials[active].author}
                  </p>
                  <p className="text-white/50 text-sm">Verified Patient</p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={prev}
                    className="h-11 w-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Previous review"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    onClick={next}
                    className="h-11 w-11 rounded-xl bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
                    aria-label="Next review"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex justify-center gap-2 mt-6">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    i === active
                      ? "w-8 bg-secondary"
                      : "w-2 bg-white/30 hover:bg-white/50"
                  }`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-12">
          {testimonials.slice(0, 3).map((t, i) => (
            <FadeIn key={t.author + i} delay={i * 0.1}>
              <div className="bg-white/5 rounded-2xl p-6 border border-white/10 h-full">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(5)].map((_, j) => (
                    <Star
                      key={j}
                      className="h-3.5 w-3.5 fill-secondary text-secondary"
                    />
                  ))}
                </div>
                <p className="text-white/80 text-sm leading-relaxed mb-3 line-clamp-4">
                  &ldquo;{t.quote}&rdquo;
                </p>
                <p className="text-secondary text-sm font-medium">— {t.author}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
