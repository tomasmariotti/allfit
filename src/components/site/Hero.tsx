import { ArrowRight, MessageCircle, Star, Users, Clock, Dumbbell } from "lucide-react";
import heroImg from "@/assets/hero-gym.jpg";

const stats = [
  { icon: Users, value: "+500", label: "Socios activos" },
  { icon: Star, value: "4.6★", label: "En Google" },
  { icon: Clock, value: "6–23h", label: "Horarios amplios" },
  { icon: Dumbbell, value: "100%", label: "Equipamiento premium" },
];

export function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={heroImg}
          alt="Interior premium del gimnasio All Fit Ranelagh"
          className="h-full w-full object-cover"
          width={1920}
          height={1080}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/60 to-background" />
        <div className="absolute inset-0 bg-grid opacity-30 mask-fade-b" />
        <div
          className="absolute -top-40 left-1/2 -translate-x-1/2 h-[600px] w-[900px] rounded-full blur-3xl opacity-40"
          style={{ background: "var(--gradient-radial)" }}
        />
      </div>

      <div className="mx-auto max-w-7xl px-4 w-full">
        <div className="max-w-4xl">
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-medium text-muted-foreground animate-fade-in">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            Ranelagh · Av. Eva Perón 4127
          </div>

          <h1 className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight animate-fade-up">
            TU MEJOR VERSIÓN
            <br />
            <span className="gradient-text text-glow">EMPIEZA HOY</span>
          </h1>

          <p className="mt-6 text-lg sm:text-xl text-muted-foreground max-w-2xl animate-fade-up" style={{ animationDelay: "120ms" }}>
            Entrená en el gimnasio más moderno y completo de Ranelagh.
          </p>
          <p className="mt-3 text-sm sm:text-base text-muted-foreground/80 max-w-2xl animate-fade-up" style={{ animationDelay: "200ms" }}>
            Máquinas de última generación, entrenadores profesionales y un ambiente diseñado para superarte todos los días.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 animate-fade-up" style={{ animationDelay: "280ms" }}>
            <a
              href="#contacto"
              className="shimmer-btn group inline-flex items-center gap-2 rounded-xl gradient-anim text-primary-foreground px-7 py-4 font-semibold shadow-glow hover:scale-[1.03] active:scale-100 transition"
            >
              Probar Ahora
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </a>
            <a
              href="https://wa.me/5491100000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass px-6 py-4 font-semibold hover:border-primary/60 transition"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              Hablar por WhatsApp
            </a>
          </div>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 animate-fade-up" style={{ animationDelay: "380ms" }}>
          {stats.map((s) => (
            <div
              key={s.label}
              className="glass hover-lift rounded-2xl p-4 sm:p-5 hover:border-primary/50 transition group"
            >
              <s.icon className="h-5 w-5 text-primary mb-3 group-hover:scale-125 group-hover:rotate-6 transition duration-300" />
              <div className="font-display text-3xl sm:text-4xl">{s.value}</div>
              <div className="text-xs sm:text-sm text-muted-foreground mt-1">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center animate-fade-in" style={{ animationDelay: "600ms" }}>
          <div className="h-10 w-6 rounded-full border-2 border-primary/40 flex items-start justify-center p-1.5">
            <span className="block h-1.5 w-1 rounded-full bg-primary animate-scroll-hint" />
          </div>
        </div>
      </div>
    </section>
  );
}
