import { Star, Quote } from "lucide-react";
import { Reveal } from "./Reveal";

const reviews = [
  { name: "Claudia Rapacewicz", text: "El gimnasio está buenísimo y los entrenadores son unos genios.", initials: "CR" },
  { name: "Florencia Nieto", text: "Máquinas nuevas, impecable limpieza y horarios súper amplios.", initials: "FN" },
  { name: "Daiana Franco", text: "Todo siempre impecable. Se siente el cuidado y la limpieza.", initials: "DF" },
  { name: "Martín Sosa", text: "Excelente ambiente, atención de primera y equipamiento moderno.", initials: "MS" },
  { name: "Lucía Pérez", text: "Me encanta venir cada día. El espacio es enorme y muy bien cuidado.", initials: "LP" },
];

export function Reviews() {
  const items = [...reviews, ...reviews];
  return (
    <section id="resenas" className="relative py-24 sm:py-32 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest">
              <span className="h-px w-8 bg-primary" /> Reseñas <span className="h-px w-8 bg-primary" />
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl leading-[0.95]">
              LO QUE DICEN NUESTROS SOCIOS
            </h2>
            <div className="mt-6 inline-flex items-center gap-2 glass rounded-full px-5 py-2">
              <div className="flex">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                ))}
              </div>
              <span className="font-display text-xl text-glow">4.6</span>
              <span className="text-sm text-muted-foreground">en Google</span>
            </div>
          </div>
        </Reveal>
      </div>

      <div className="mt-14 relative">
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10" />
        <div className="flex gap-5 w-max animate-marquee">
          {items.map((r, i) => (
            <div
              key={i}
              className="w-[320px] sm:w-[380px] glass rounded-3xl p-6 hover:border-primary/50 transition"
            >
              <Quote className="h-7 w-7 text-primary/70" />
              <p className="mt-4 text-foreground/90 leading-relaxed">"{r.text}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center font-bold text-primary-foreground">
                  {r.initials}
                </div>
                <div>
                  <div className="font-semibold">{r.name}</div>
                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star key={j} className="h-3 w-3 fill-primary text-primary" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
