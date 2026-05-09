import { Clock } from "lucide-react";
import { Reveal } from "./Reveal";

const schedule = [
  { day: "Lunes a Viernes", hours: "6:00 — 23:00", highlight: true },
  { day: "Sábados", hours: "9:00 — 21:00" },
  { day: "Domingos", hours: "15:00 — 19:00" },
  { day: "Feriados", hours: "9:00 — 17:00" },
];

export function Schedule() {
  return (
    <section id="horarios" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest">
              <span className="h-px w-8 bg-primary" /> Horarios <span className="h-px w-8 bg-primary" />
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl leading-[0.95]">
              ABIERTO CUANDO LO NECESITÁS
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Más de 90 horas semanales para que entrenes en tu mejor momento.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {schedule.map((s, i) => (
            <Reveal key={s.day} delay={i * 90}>
              <div
                className={`relative glass rounded-3xl p-6 h-full overflow-hidden transition hover:-translate-y-1 ${
                  s.highlight ? "ring-1 ring-primary/40 glow" : ""
                }`}
              >
                <div className="flex items-center justify-between">
                  <Clock className="h-5 w-5 text-primary" />
                  {s.highlight && (
                    <span className="text-[10px] uppercase tracking-widest text-primary font-bold">
                      Horario extendido
                    </span>
                  )}
                </div>
                <div className="mt-6 text-sm text-muted-foreground uppercase tracking-wider">{s.day}</div>
                <div className="mt-2 font-display text-3xl sm:text-4xl text-glow">{s.hours}</div>
                <div className="mt-4 h-1.5 rounded-full bg-white/5 overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-primary to-primary-glow" style={{ width: s.highlight ? "95%" : "65%" }} />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
