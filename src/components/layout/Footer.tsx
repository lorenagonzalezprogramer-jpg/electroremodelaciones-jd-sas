import Link from "next/link";
import { MapPin, ShieldCheck } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-black text-slate-300">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3">
        <div className="space-y-3">
          <p className="text-base font-extrabold text-white">
            Electroremodelaciones JD SAS
          </p>
          <p className="text-xs leading-relaxed text-slate-400">
            Soluciones integrales en electricidad, remodelaciones y seguridad para hogares y empresas.
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            {/* WhatsApp */}
            <a
              href="https://wa.me/573102294121"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 text-white transition hover:scale-105 hover:bg-emerald-500"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M20.52 3.48A11.86 11.86 0 0 0 12.07 0C5.5 0 .16 5.34.16 11.91c0 2.1.55 4.15 1.6 5.96L0 24l6.31-1.65a11.86 11.86 0 0 0 5.76 1.47h.01c6.57 0 11.91-5.34 11.91-11.91 0-3.18-1.24-6.17-3.47-8.43ZM12.08 21.8h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.86 9.86 0 0 1-1.51-5.26c0-5.46 4.44-9.9 9.9-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7c0 5.46-4.44 9.89-9.91 9.89Zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.21 3.07.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
              </svg>
            </a>

            {/* Facebook */}
            <a
              href="https://www.facebook.com/share/1E9Cvzt4gV/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-600 text-white transition hover:scale-105 hover:bg-blue-500"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95Z" />
              </svg>
            </a>

            {/* Instagram */}
            <a
              href="https://www.instagram.com/electroremodelaciones_jd?knvt=MWg3ams0aGpscXhhbQ=="
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-tr from-amber-500 via-pink-600 to-purple-600 text-white transition hover:scale-105"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4H7.6Zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z" />
              </svg>
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/@electroremodelacionesjd?_r=1&_t=ZS-9C92bLe8TFB"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700 bg-slate-900 text-white transition hover:scale-105 hover:border-cyan-400"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1Z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="space-y-2 text-xs">
          <p className="font-bold uppercase tracking-wider text-white">
            Servicios y navegación
          </p>
          <ul className="space-y-1.5 text-slate-400">
            <li>
              <Link href="/#servicios" className="hover:text-white">
                Electricidad
              </Link>
            </li>
            <li>
              <Link href="/#servicios" className="hover:text-white">
                Remodelaciones
              </Link>
            </li>
            <li>
              <Link href="/#servicios" className="hover:text-white">
                Seguridad
              </Link>
            </li>
            <li>
              <Link href="/#cotizar" className="hover:text-white">
                Solicitar cotización
              </Link>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 text-xs">
          <p className="font-bold uppercase tracking-wider text-white">
            Cobertura y respaldo
          </p>
          <p className="flex items-start gap-2 text-slate-400">
            <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
            <span>Operación en Bogotá y cobertura a nivel nacional.</span>
          </p>
          <p className="flex items-start gap-2 text-slate-400">
            <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
            <span>Atención para hogares, locales, oficinas y empresas.</span>
          </p>
          <p className="pt-1 text-slate-500">
            Política de tratamiento de datos personales
          </p>
        </div>
      </div>

      <div className="border-t border-slate-900 px-4 py-4 text-center text-xs text-slate-500">
        © 2026 Electroremodelaciones JD SAS. Todos los derechos reservados.
      </div>
    </footer>
  );
}
