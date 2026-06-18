"use client";

import { MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { Button } from "@/components/ui/button";
import { clinic } from "@/lib/data";

export function LocationSection() {
  return (
    <section id="contact" className="section-padding bg-warm-glow">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-14 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Visit Us
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
              Location & Contact
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              We look forward to hearing from you. Schedule an appointment or
              stop by our Smith Center office — we&apos;re here to help.
            </p>
          </div>
        </FadeIn>

        <div className="grid lg:grid-cols-5 gap-8">
          <FadeIn className="lg:col-span-2">
            <div className="space-y-4">
              <div className="card-premium p-6 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                    <MapPin className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Address
                    </h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">
                      {clinic.address.street}
                      <br />
                      {clinic.address.city}, {clinic.address.state}{" "}
                      {clinic.address.zip}
                    </p>
                    <a
                      href={clinic.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary text-sm font-medium mt-2 hover:underline"
                    >
                      Get Directions
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </div>

              <div className="card-premium p-6 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                    <Phone className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">
                      Phone
                    </h3>
                    <a
                      href={clinic.phoneHref}
                      className="text-primary text-lg font-semibold hover:underline"
                    >
                      {clinic.phone}
                    </a>
                    <p className="text-muted-foreground text-sm mt-1">
                      Call to schedule your appointment
                    </p>
                  </div>
                </div>
              </div>

              <div className="card-premium p-6 bg-white">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-accent flex items-center justify-center shrink-0">
                    <Clock className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-3">
                      Office Hours
                    </h3>
                    <ul className="space-y-2">
                      {clinic.hours.map((h) => (
                        <li
                          key={h.day}
                          className="flex justify-between text-sm"
                        >
                          <span className="text-muted-foreground">{h.day}</span>
                          <span
                            className={
                              h.hours === "Closed"
                                ? "text-muted-foreground/60"
                                : "font-medium text-foreground"
                            }
                          >
                            {h.hours}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.15} className="lg:col-span-3">
            <div className="card-premium overflow-hidden bg-white h-full min-h-[400px]">
              <iframe
                title="Smith Center Dental Clinic location"
                src="https://maps.google.com/maps?q=108+West+Kansas+Street+Smith+Center+KS+66967&output=embed"
                className="w-full h-full min-h-[400px] border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </FadeIn>
        </div>

        <FadeIn className="mt-10">
          <div className="card-premium p-8 bg-white max-w-2xl mx-auto">
            <h3 className="text-xl font-display font-semibold text-foreground mb-2 text-center">
              Request an Appointment
            </h3>
            <p className="text-muted-foreground text-sm text-center mb-6">
              Fill out the form below and we&apos;ll get back to you as soon as
              possible.
            </p>
            <form
              className="space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href = clinic.phoneHref;
              }}
            >
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Your Name *"
                  required
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone Number *"
                  required
                  className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
                />
              </div>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full h-12 px-4 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm"
              />
              <textarea
                placeholder="How can we help you?"
                rows={3}
                className="w-full px-4 py-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30 text-sm resize-none"
              />
              <Button type="submit" size="lg" className="w-full">
                Send Message
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                By submitting, you consent to receive text messages, emails,
                and/or phone calls from this office.
              </p>
            </form>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
