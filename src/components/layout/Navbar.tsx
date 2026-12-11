import Link from "next/link";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-blue-950/80 bg-[#071324]/95 text-white backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white ring-2 ring-blue-400/60">
            <img
              src="/logo/LOGO1.png"
              alt="LOGO 1"
              className="h-full w-full scale-150 object-cover"
            />
          </div>
          <div className="leading-tight">
            <span className="block text-sm font-extrabold tracking-tight text-white sm:text-base">
              Electroremodelaciones JD SAS
            </span>
            <span className="block text-[11px] font-semibold text-blue-300">
              Bogotá y Nivel Nacional
            </span>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 text-sm font-medium text-slate-200 md:flex">
          <Link href="/" className="transition hover:text-white">
            Inicio
          </Link>
          <a href="#servicios" className="transition hover:text-white">
            Servicios
          </a>
          <a href="#cobertura" className="transition hover:text-white">
            Cobertura
          </a>
          <a href="#cotizar" className="transition hover:text-white">
            Contacto
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <WhatsAppButton label="WhatsApp" className="px-3.5 py-2 text-xs" />
          <a
            href="#cotizar"
            className="rounded-lg bg-blue-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-blue-500"
          >
            Solicitar cotización
          </a>
        </div>
      </div>
    </header>
  );
}
