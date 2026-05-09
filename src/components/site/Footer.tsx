import { Instagram, Facebook, MessageCircle, MapPin, Clock } from "lucide-react";
import logo from "@/assets/logo.png";

export function Footer() {
  return (
    <footer className="relative border-t border-border">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <div className="grid md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2">
              <img src={logo} alt="All Fit logo" className="h-10 w-10 object-contain" />
              <span className="font-display text-2xl tracking-wider">
                ALL<span className="text-primary">FIT</span>
              </span>
            </div>
            <p className="mt-5 text-muted-foreground max-w-md">
              El gimnasio más moderno de Ranelagh. Equipamiento premium, entrenadores profesionales y la mejor energía para superarte cada día.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#" aria-label="Instagram" className="h-10 w-10 rounded-xl glass flex items-center justify-center hover:border-primary/60 transition">
                <Instagram className="h-4 w-4" />
              </a>
              <a href="#" aria-label="Facebook" className="h-10 w-10 rounded-xl glass flex items-center justify-center hover:border-primary/60 transition">
                <Facebook className="h-4 w-4" />
              </a>
              <a href="https://wa.me/5491100000000" aria-label="WhatsApp" className="h-10 w-10 rounded-xl glass flex items-center justify-center hover:border-primary/60 transition">
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Ubicación</div>
            <div className="mt-3 flex items-start gap-2 text-sm">
              <MapPin className="h-4 w-4 text-primary mt-0.5" />
              <span>Av. Eva Perón 4127<br />Ranelagh, Berazategui<br />Buenos Aires</span>
            </div>
          </div>

          <div>
            <div className="text-xs uppercase tracking-widest text-muted-foreground">Horarios</div>
            <ul className="mt-3 space-y-2 text-sm">
              <li className="flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5" /> Lun – Vie · 6 a 23h</li>
              <li className="flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5" /> Sábados · 9 a 21h</li>
              <li className="flex items-start gap-2"><Clock className="h-4 w-4 text-primary mt-0.5" /> Domingos · 15 a 19h</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
          <div>© {new Date().getFullYear()} All Fit Ranelagh. Todos los derechos reservados.</div>
          <div>Diseñado con energía premium.</div>
        </div>
      </div>
    </footer>
  );
}
