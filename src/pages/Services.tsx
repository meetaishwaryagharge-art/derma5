import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { services } from "@/data/clinic";

const Services = () => (
  <div>
    <section className="bg-gradient-hero py-20">
      <div className="container mx-auto text-center max-w-3xl">
        <span className="text-xs uppercase tracking-[0.25em] text-magenta font-semibold">Services</span>
        <h1 className="font-serif text-5xl md:text-6xl mt-3">Comprehensive Skin, Hair & Laser Treatments</h1>
        <p className="mt-6 text-muted-foreground text-lg">Advanced Aesthetic & Dermatology Solutions Tailored for You</p>
      </div>
    </section>

    <section className="container mx-auto py-20 space-y-20">
      {services.map((s, i) => (
        <div key={s.slug} className="grid lg:grid-cols-2 gap-12 items-center">
          <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
            <div className="absolute -inset-4 bg-gradient-magenta opacity-15 blur-3xl rounded-full" />
            <img
              src={s.image}
              alt={s.title}
              loading="lazy"
              className="relative rounded-3xl shadow-soft object-cover w-full aspect-[4/3]"
            />
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.25em] text-magenta font-semibold">Service</span>
            <h2 className="font-serif text-4xl mt-2 mb-4">{s.title}</h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">{s.short}</p>
            <div className="grid sm:grid-cols-2 gap-2 mb-7">
              {s.treatments.slice(0, 6).map(t => (
                <div key={t.name} className="flex items-center gap-2 text-sm text-foreground/80">
                  <CheckCircle2 size={14} className="text-primary shrink-0" /> {t.name}
                </div>
              ))}
            </div>
            <Link to={`/services/${s.slug}`} className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground font-semibold rounded-full hover:opacity-90 transition">
              {s.cta} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      ))}
    </section>
  </div>
);

export default Services;
