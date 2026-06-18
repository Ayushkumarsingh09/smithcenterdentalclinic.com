"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Phone, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { clinic, navLinks } from "@/lib/data";
import { cn } from "@/lib/utils";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className="hidden sm:block bg-primary text-primary-foreground text-sm">
        <div className="container-custom flex items-center justify-between py-2">
          <p>{clinic.address.full}</p>
          <a
            href={clinic.phoneHref}
            className="font-medium hover:underline flex items-center gap-1.5"
          >
            <Phone className="h-3.5 w-3.5" />
            {clinic.phone}
          </a>
        </div>
      </div>

      <header
        className={cn(
          "sticky top-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-border/50"
            : "bg-white/80 backdrop-blur-md"
        )}
      >
        <div className="container-custom flex items-center justify-between py-4">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-[#3d8b7a] text-white font-bold text-lg shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform">
              SC
            </div>
            <div>
              <p className="font-display text-lg font-semibold text-foreground leading-tight">
                Smith Center Dental
              </p>
              <p className="text-xs text-muted-foreground tracking-wide">
                Clinic
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors rounded-lg hover:bg-accent"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a href={clinic.phoneHref} className="hidden md:block">
              <Button variant="outline" size="sm" className="gap-2">
                <Phone className="h-4 w-4" />
                Call Now
              </Button>
            </a>
            <Link href="#contact" className="hidden sm:block">
              <Button size="sm" className="gap-2">
                <Calendar className="h-4 w-4" />
                Schedule
              </Button>
            </Link>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden h-10 w-10 flex items-center justify-center rounded-xl hover:bg-accent"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div className="lg:hidden border-t border-border bg-white">
            <nav className="container-custom py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="px-4 py-3 text-base font-medium rounded-xl hover:bg-accent hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <div className="mt-3 pt-3 border-t border-border flex flex-col gap-2">
                <a href={clinic.phoneHref}>
                  <Button variant="outline" className="w-full gap-2">
                    <Phone className="h-4 w-4" />
                    {clinic.phone}
                  </Button>
                </a>
                <Link href="#contact" onClick={() => setIsOpen(false)}>
                  <Button className="w-full gap-2">
                    <Calendar className="h-4 w-4" />
                    Schedule Appointment
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
