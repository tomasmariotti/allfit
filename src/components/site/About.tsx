import { Sparkles, Users2, Wrench, Clock4, Heart, ShieldCheck } from "lucide-react";
import { Reveal } from "./Reveal";
import aboutImg from "@/assets/about-training.jpg";

const features = [
  { icon: Sparkles, title: "Limpieza impecable", desc: "Cada espacio cuidado al detalle." },
  { icon: Heart, title: "Buen ambiente", desc: "Una comunidad fitness motivadora." },
  { icon: Users2, title: "Entrenadores atentos", desc: "Profesionales que te acompañan." },
  { icon: Wrench, title: "Máquinas modernas", desc: "Equipamiento de última generación." },
  { icon: Clock4, title: "Horarios amplios", desc: "Adaptados a tu rutina." },
  { icon: ShieldCheck, title: "Espacio seguro", desc: "Pensado para entrenar tranquilo." },
];

export function About() {
  return (
    <section id="sobre" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
        <Reveal>
          <div className="relative">
            <div className="absolute -inset-6 bg-primary/10 blur-3xl rounded-full" />
            <div className="relative overflow-hidden rounded-3xl border border-border glass">
              <img
                src={aboutImg}
                alt="Personas entrenando en All Fit"
                loading="lazy"
                className="w-full aspect-[4/5] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 glass rounded-2xl p-4 flex items-center gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/20 ring-1 ring-primary/40 flex items-center justify-center">
                  <Heart className="h-4 w-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold">Comunidad fitness</div>
                  <div className="text-xs text-muted-foreground">Una experiencia que motiva.</div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <div>
          <Reveal>
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest">
              <span className="h-px w-8 bg-primary" /> Sobre All Fit
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl leading-[0.95]">
              UN ESPACIO CREADO
              <br />
              <span className="gradient-text">PARA SUPERARTE</span>
            </h2>
            <p className="mt-6 text-muted-foreground text-lg max-w-xl">
              All Fit es un gimnasio ubicado en Av. Eva Perón 4127, Ranelagh, pensado para quienes buscan
              entrenar en un ambiente moderno, limpio y profesional.
            </p>
          </Reveal>

          <div className="mt-10 grid sm:grid-cols-2 gap-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 70}>
                <div className="glass rounded-2xl p-5 h-full hover:border-primary/50 hover:-translate-y-0.5 transition group">
                  <f.icon className="h-5 w-5 text-primary mb-3 group-hover:scale-110 transition" />
                  <div className="font-semibold">{f.title}</div>
                  <div className="text-sm text-muted-foreground mt-1">{f.desc}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
