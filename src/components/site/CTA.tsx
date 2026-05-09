import { ArrowRight, MessageCircle } from "lucide-react";
import { Reveal } from "./Reveal";

export function CTA() {
  return (
    <section id="contacto" className="relative py-28 sm:py-40 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0" style={{ background: "var(--gradient-dark)" }} />
        <div className="absolute inset-0 bg-grid opacity-30" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[500px] w-[800px] rounded-full bg-primary/30 blur-[140px]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 text-center">
        <Reveal>
          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-xs font-medium">
            <span className="h-2 w-2 rounded-full bg-primary animate-pulse-glow" />
            Sumate hoy
          </div>
          <h2 className="mt-6 font-display text-5xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight">
            EL MOMENTO DE CAMBIAR
            <br />
            <span className="gradient-text text-glow">ES AHORA</span>
          </h2>
          <p className="mt-6 text-lg text-muted-foreground max-w-2xl mx-auto">
            Sumate a All Fit y entrená en un espacio pensado para sacar tu mejor versión.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <a
              href="https://wa.me/5491100000000"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl bg-primary text-primary-foreground px-8 py-4 font-semibold shadow-glow hover:scale-[1.03] transition"
            >
              Comenzar Hoy
              <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition" />
            </a>
            <a
              href="https://wa.me/5491100000000"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl glass px-7 py-4 font-semibold hover:border-primary/60 transition"
            >
              <MessageCircle className="h-4 w-4 text-primary" />
              WhatsApp
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
