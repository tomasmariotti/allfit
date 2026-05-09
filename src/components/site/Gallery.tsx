import { Reveal } from "./Reveal";
import g1 from "@/assets/gallery-cardio.jpg";
import g2 from "@/assets/gallery-dumbbells.jpg";
import g3 from "@/assets/gallery-squat.jpg";
import g4 from "@/assets/gallery-class.jpg";
import g5 from "@/assets/gallery-machine.jpg";
import g6 from "@/assets/gallery-trainer.jpg";

const images = [
  { src: g3, label: "Musculación", className: "md:col-span-2 md:row-span-2 aspect-[4/5] md:aspect-auto" },
  { src: g1, label: "Cardio", className: "aspect-square" },
  { src: g2, label: "Pesos libres", className: "aspect-square" },
  { src: g4, label: "Clases grupales", className: "md:col-span-2 aspect-[16/9]" },
  { src: g5, label: "Máquinas premium", className: "aspect-square" },
  { src: g6, label: "Entrenadores", className: "aspect-square" },
];

export function Gallery() {
  return (
    <section id="galeria" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest">
              <span className="h-px w-8 bg-primary" /> Galería
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl leading-[0.95]">
              UN VISTAZO ADENTRO
            </h2>
            <p className="mt-4 text-muted-foreground text-lg">
              Espacios pensados para que cada entrenamiento sea una experiencia.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[180px] sm:auto-rows-[220px]">
          {images.map((im, i) => (
            <Reveal key={i} delay={i * 60} className={im.className}>
              <div className="group relative h-full w-full overflow-hidden rounded-2xl border border-border">
                <img
                  src={im.src}
                  alt={im.label}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-90 group-hover:opacity-100 transition" />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between">
                  <span className="text-sm font-semibold tracking-wide">{im.label}</span>
                  <span className="h-2 w-2 rounded-full bg-primary shadow-glow opacity-0 group-hover:opacity-100 transition" />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
