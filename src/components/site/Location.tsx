import { MapPin, Navigation, Phone } from "lucide-react";
import { Reveal } from "./Reveal";

export function Location() {
  const address = "Av. Eva Perón 4127, Ranelagh, Berazategui, Buenos Aires";
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
  return (
    <section id="ubicacion" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-primary uppercase tracking-widest">
              <span className="h-px w-8 bg-primary" /> Ubicación
            </div>
            <h2 className="mt-4 font-display text-4xl sm:text-6xl leading-[0.95]">
              VENÍ A CONOCERNOS
            </h2>
          </div>
        </Reveal>

        <div className="mt-12 grid lg:grid-cols-5 gap-6">
          <Reveal className="lg:col-span-2">
            <div className="glass rounded-3xl p-7 h-full flex flex-col">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-2xl bg-primary/15 ring-1 ring-primary/40 flex items-center justify-center">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <div className="text-xs uppercase tracking-widest text-muted-foreground">Dirección</div>
                  <div className="font-display text-xl">All Fit Ranelagh</div>
                </div>
              </div>

              <div className="mt-6 space-y-3 text-foreground/90">
                <div className="text-lg">📍 Av. Eva Perón 4127</div>
                <div className="text-muted-foreground">Ranelagh, Berazategui</div>
                <div className="text-muted-foreground">Buenos Aires, Argentina</div>
              </div>

              <div className="mt-auto pt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary text-primary-foreground px-5 py-3 font-semibold shadow-glow hover:scale-[1.03] transition"
                >
                  <Navigation className="h-4 w-4" />
                  Cómo llegar
                </a>
                <a
                  href="tel:+5491100000000"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 font-semibold hover:bg-white/5 transition"
                >
                  <Phone className="h-4 w-4 text-primary" />
                  Llamar
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-3" delay={120}>
            <div className="relative rounded-3xl overflow-hidden glass h-[420px] lg:h-full">
              <iframe
                title="Mapa All Fit Ranelagh"
                src={`https://www.google.com/maps?q=${encodeURIComponent(address)}&output=embed`}
                className="h-full w-full grayscale-[40%] contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-border rounded-3xl" />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
