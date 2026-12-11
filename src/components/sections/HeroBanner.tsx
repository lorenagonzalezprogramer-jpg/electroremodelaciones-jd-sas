import { MapPin, CheckCircle2, ArrowRight } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

export function HeroBanner() {
  return (
    <section className="border-b border-slate-200 bg-gradient-to-br from-sky-50 via-white to-blue-50 py-14 px-4 text-slate-900 sm:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
        <div className="space-y-6 lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-100/70 px-3.5 py-1.5 text-xs font-bold text-blue-900">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-blue-700" />
            <span>Cobertura en Bogotá y a nivel nacional · Hogares y empresas</span>
          </div>

          <h1 className="text-3xl font-extrabold tracking-tight text-slate-950 sm:text-5xl lg:leading-[1.12]">
            Electricidad, remodelaciones y seguridad que{" "}
            <span className="text-blue-700">protegen tu espacio y tu operación</span>
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-slate-700 sm:text-lg">
            En <strong className="text-slate-950">Electroremodelaciones JD SAS</strong>{" "}
            transformamos viviendas y adecuamos oficinas, locales o sedes empresariales con
            soluciones confiables, atención ágil en Bogotá y cobertura a nivel nacional.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <a
              href="#cotizar"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-700 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-800"
            >
              <span>Solicitar cotización</span>
              <ArrowRight className="h-4 w-4" />
            </a>
            <WhatsAppButton className="border-emerald-600 bg-white text-emerald-800 hover:bg-emerald-50" />
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-blue-200/80 bg-white p-6 shadow-sm space-y-5">
            <p className="text-xs font-extrabold uppercase tracking-wider text-blue-700">
              Respaldo técnico y operativo
            </p>
            <ul className="space-y-3.5 text-sm text-slate-700">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span>Un solo aliado técnico para electricidad, remodelaciones y seguridad.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span>Atención directa en Bogotá y proyectos programados a nivel nacional.</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-700" />
                <span>Soluciones adaptadas tanto a hogares como a empresas y comercios.</span>
              </li>
            </ul>
            <div className="border-t border-slate-100 pt-4 text-xs font-medium text-slate-500">
              Electroremodelaciones JD SAS · Precisión, confianza y cumplimiento.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
