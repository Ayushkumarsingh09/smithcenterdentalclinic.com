"use client";

import Link from "next/link";
import { Phone, Calendar } from "lucide-react";
import { clinic } from "@/lib/data";

export function StickyActions() {
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 sm:hidden">
      <div className="flex border-t border-border bg-white/95 backdrop-blur-xl shadow-[0_-4px_20px_rgba(0,0,0,0.08)]">
        <a
          href={clinic.phoneHref}
          className="flex-1 flex items-center justify-center gap-2 py-4 text-primary font-semibold text-sm border-r border-border hover:bg-accent transition-colors"
        >
          <Phone className="h-5 w-5" />
          Call Now
        </a>
        <Link
          href="#contact"
          className="flex-1 flex items-center justify-center gap-2 py-4 bg-primary text-white font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          <Calendar className="h-5 w-5" />
          Schedule
        </Link>
      </div>
    </div>
  );
}
