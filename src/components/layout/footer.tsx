import Link from "next/link";
import { Phone, MapPin, Clock } from "lucide-react";
import { clinic, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="bg-foreground text-white/90">
      <div className="container-custom py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white font-bold">
                SC
              </div>
              <div>
                <p className="font-display text-lg font-semibold text-white">
                  Smith Center Dental
                </p>
                <p className="text-xs text-white/60">Clinic</p>
              </div>
            </div>
            <p className="text-sm text-white/70 leading-relaxed">
              Compassionate family and cosmetic dentistry for Smith Center and
              the surrounding community.
            </p>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/70 hover:text-secondary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Contact
            </h4>
            <ul className="space-y-3 text-sm text-white/70">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 text-secondary shrink-0" />
                {clinic.address.full}
              </li>
              <li>
                <a
                  href={clinic.phoneHref}
                  className="flex items-center gap-2 hover:text-secondary transition-colors"
                >
                  <Phone className="h-4 w-4 text-secondary" />
                  {clinic.phone}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg font-semibold text-white mb-4">
              Office Hours
            </h4>
            <ul className="space-y-2 text-sm">
              {clinic.hours.map((h) => (
                <li
                  key={h.day}
                  className="flex justify-between gap-4 text-white/70"
                >
                  <span className="flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 text-secondary" />
                    {h.day}
                  </span>
                  <span
                    className={
                      h.hours === "Closed" ? "text-white/40" : "text-white/80"
                    }
                  >
                    {h.hours}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-white/50">
          <p>
            &copy; {new Date().getFullYear()} {clinic.name}. All rights reserved.
          </p>
          <p>Family dentistry with a small-town heart.</p>
        </div>
      </div>
    </footer>
  );
}
