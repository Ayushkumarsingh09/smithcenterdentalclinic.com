import Image from "next/image";
import { GraduationCap } from "lucide-react";
import { FadeIn } from "@/components/ui/fade-in";
import { dentists, staff } from "@/lib/data";

export function TeamSection() {
  return (
    <section id="team" className="section-padding bg-warm-glow">
      <div className="container-custom">
        <FadeIn>
          <div className="text-center mb-16 max-w-3xl mx-auto">
            <p className="text-secondary font-semibold text-sm tracking-widest uppercase mb-3">
              Meet Your Dental Team
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-semibold text-foreground mb-4">
              People You&apos;ll Feel Comfortable With
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed">
              The first thing you&apos;ll notice when you walk into our Smith
              Center family dental practice is the incredibly friendly and
              inviting atmosphere. Our team has been hand-picked to provide you
              the best possible experience.
            </p>
          </div>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {dentists.map((doctor, i) => (
            <FadeIn key={doctor.name} delay={i * 0.15}>
              <div className="card-premium overflow-hidden bg-white">
                <div className="grid sm:grid-cols-5 gap-0">
                  <div className="sm:col-span-2 relative aspect-[4/5] sm:aspect-auto sm:min-h-[320px] bg-accent">
                    <Image
                      src={doctor.image}
                      alt={doctor.name}
                      fill
                      className="object-cover object-top"
                    />
                  </div>
                  <div className="sm:col-span-3 p-8">
                    <p className="text-secondary text-sm font-semibold uppercase tracking-wide mb-1">
                      {doctor.role}
                    </p>
                    <h3 className="text-2xl font-display font-semibold text-foreground mb-1">
                      {doctor.shortName}
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4">
                      {doctor.title}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                      {doctor.bio}
                    </p>
                    <p className="text-muted-foreground text-sm leading-relaxed mb-5 italic">
                      {doctor.personal}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {doctor.credentials.map((cred) => (
                        <span
                          key={cred}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent text-primary text-xs font-medium"
                        >
                          <GraduationCap className="h-3.5 w-3.5" />
                          {cred}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        <FadeIn>
          <h3 className="text-2xl font-display font-semibold text-center text-foreground mb-10">
            Our Caring Support Team
          </h3>
        </FadeIn>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {staff.map((member, i) => (
            <FadeIn key={member.name} delay={i * 0.1}>
              <div className="card-premium overflow-hidden bg-white text-center">
                <div className="relative aspect-[3/4] bg-accent">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover object-top"
                  />
                </div>
                <div className="p-6">
                  <h4 className="text-xl font-display font-semibold text-foreground">
                    {member.name}
                  </h4>
                  <p className="text-secondary text-sm font-medium mb-3">
                    {member.role}
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
