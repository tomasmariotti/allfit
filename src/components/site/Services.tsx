import { Dumbbell, HeartPulse, UserCog, Users } from "lucide-react";
import { Reveal } from "./Reveal";

const services = [
  { icon: Dumbbell, title: "Musculación", desc: "Zona de entrenamiento con peso libre y máquinas de fuerza." },
  { icon: HeartPulse, title: "Cardio Premium", desc: "Equipamiento moderno para mejorar resistencia y rendimiento." },
  { icon: UserCog, title: "Entrenamiento Personalizado", desc: "Profesionales que te acompañan para alcanzar tus objetivos." },
  { icon: Users, title: "Clases Grupales", desc: "Entrenamientos dinámicos en un ambiente motivador." },
];

export function Services() {
  return (
    <section id="servicios" className="relative py-24 sm:py-32">
      <div className="absolute inset-0 -z-10 opacity-60">
        <div className="absolute top-20 -left-40 h-[400px] w-[400px] rounded-full bg-primary/15 blur-[120px]" />
        <div className="absolute bottom-0 right-0 h-[300px] w-[300px] rounded-full bg-primary/10 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest">
              <span className="h-px w-8 bg-primary" /> Nuestros servicios
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl leading-[0.95]">
              ENTRENÁ COMO VOS QUIERAS
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Una experiencia completa pensada para cada objetivo y nivel.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 90}>
              <div className="group relative glass rounded-3xl p-7 sm:p-8 overflow-hidden h-full hover:border-primary/60 transition">
                <div className="absolute -top-24 -right-24 h-60 w-60 rounded-full bg-primary/15 blur-3xl opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative flex items-start gap-5">
                  <div className="flex-shrink-0 h-14 w-14 rounded-2xl bg-primary/15 ring-1 ring-primary/30 flex items-center justify-center group-hover:scale-110 group-hover:ring-primary transition">
                    <s.icon className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl tracking-wide">{s.title}</h3>
                    <p className="mt-3 text-muted-foreground">{s.desc}</p>
                  </div>
                </div>
                <div className="relative mt-8 flex items-center justify-between text-sm">
                  <span className="text-muted-foreground/70">Disponible todos los días</span>
                  <span className="text-primary font-semibold opacity-0 group-hover:opacity-100 translate-x-[-8px] group-hover:translate-x-0 transition">
                    Conocer más →
                  </span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
