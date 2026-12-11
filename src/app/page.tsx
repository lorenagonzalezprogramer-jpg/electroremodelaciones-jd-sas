import {
  Zap,
  Hammer,
  Shield,
  MapPin,
  Building2,
  Home,
  CheckCircle2,
  ArrowRight,
} from "lucide-react";
import { SERVICES } from "@/data/services";
import { COVERAGE_INFO } from "@/data/coverage";
import { QuoteForm } from "@/components/ui/QuoteForm";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";

const serviceIcons = {
  electricidad: Zap,
  remodelaciones: Hammer,
  seguridad: Shield,
};

export default function HomePage() {
  return (
    <main className="bg-slate-50 text-slate-900">
      <section className="relative overflow-hidden border-b border-blue-950 bg-[#071324] py-16 px-4 text-white sm:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
          style={{ backgroundImage: "url('/logo/page%201.jpeg')" }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#071324]/75 via-[#1e3a5f]/45 to-white/20"
        />

        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-blue-400/35 bg-[#0a1d37]/85 px-3.5 py-1.5 shadow-sm backdrop-blur-sm">
              <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-full bg-white">
                <img
                  src="/logo/LOGO1.png"
                  alt="LOGO 1"
                  className="h-full w-full scale-150 object-cover"
                />
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-200">
                <MapPin className="h-3.5 w-3.5 text-blue-400" />
                Cobertura en Bogotá y a nivel nacional · Hogares y empresas
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:leading-[1.12]">
              Electricidad, remodelaciones y seguridad que{" "}
              <span className="text-blue-400">protegen tu espacio y tu operación</span>
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              En <strong className="text-white">Electroremodelaciones JD SAS</strong> transformamos
              viviendas y adecuamos oficinas, locales o sedes empresariales con soluciones
              confiables, atención ágil en Bogotá y cobertura a nivel nacional.
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              <a
                href="#cotizar"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-blue-500"
              >
                <span>Solicitar cotización</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <WhatsAppButton className="border-white/70" />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="space-y-5 rounded-2xl border border-blue-300/20 bg-[#09182e]/80 p-6 text-slate-100 shadow-xl backdrop-blur-md">
              <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                Respaldo técnico y operativo
              </p>
              <ul className="space-y-3.5 text-sm text-slate-200">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>Un solo aliado técnico para electricidad, remodelaciones y seguridad.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>Atención directa en Bogotá y proyectos programados a nivel nacional.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
                  <span>Soluciones adaptadas tanto a hogares como a empresas y comercios.</span>
                </li>
              </ul>
              <div className="border-t border-white/10 pt-4 text-xs text-slate-300/80">
                Electroremodelaciones JD SAS · Precisión, confianza y cumplimiento.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicios" className="py-16 px-4 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-2xl space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Nuestros servicios
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              Todo lo que tu espacio necesita en un solo aliado
            </h2>
            <p className="text-slate-600">
              Integramos técnica, acabados y prevención para hogares y empresas sin coordinar
              múltiples contratistas.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SERVICES.map((service) => {
              const Icon = serviceIcons[service.slug];
              return (
                <div
                  key={service.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-blue-600 hover:shadow-md"
                >
                  <div className="space-y-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-950">{service.title}</h3>
                    <p className="text-sm leading-relaxed text-slate-600">{service.shortDesc}</p>

                    <div className="space-y-2 rounded-xl border border-slate-200/80 bg-slate-50 p-3.5 text-xs text-slate-700">
                      <p className="flex items-start gap-2">
                        <Home className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-700" />
                        <span>
                          <strong>Hogares:</strong> {service.homesDesc}
                        </span>
                      </p>
                      <p className="flex items-start gap-2">
                        <Building2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-slate-900" />
                        <span>
                          <strong>Empresas:</strong> {service.businessDesc}
                        </span>
                      </p>
                    </div>
                  </div>

                  <a
                    href="#cotizar"
                    className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-slate-950 transition group-hover:text-blue-700"
                  >
                    <span>Cotizar {service.title.toLowerCase()}</span>
                    <ArrowRight className="h-4 w-4" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section id="cobertura" className="border-y border-slate-200 bg-white py-16 px-4 sm:py-20">
        <div className="mx-auto max-w-6xl space-y-10">
          <div className="max-w-3xl space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Cobertura y alcance
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              {COVERAGE_INFO.headline}
            </h2>
            <p className="text-slate-600">{COVERAGE_INFO.summary}</p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-blue-600 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-950">En Bogotá</h3>
              <p className="mt-2 text-sm text-slate-600">{COVERAGE_INFO.bogotaNote}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-sky-500 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-950">A nivel nacional</h3>
              <p className="mt-2 text-sm text-slate-600">{COVERAGE_INFO.nationalNote}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-slate-900 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-950">Hogares</h3>
              <p className="mt-2 text-sm text-slate-600">{COVERAGE_INFO.homesNote}</p>
            </div>
            <div className="rounded-2xl border border-slate-200 border-t-4 border-t-blue-900 bg-slate-50 p-5">
              <h3 className="font-bold text-slate-950">Empresas</h3>
              <p className="mt-2 text-sm text-slate-600">{COVERAGE_INFO.businessNote}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="cotizar" className="py-16 px-4 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-12 lg:items-start">
          <div className="space-y-5 lg:col-span-5">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-700">
              Contacto directo
            </span>
            <h2 className="text-2xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              ¿Tienes un proyecto en mente? Hablemos hoy
            </h2>
            <p className="text-slate-600">
              Déjanos tus datos o escríbenos por WhatsApp. Te contactamos para orientarte y cotizar
              sin complicaciones en Bogotá o a nivel nacional.
            </p>
            <div className="pt-1">
              <WhatsAppButton label="Escribir directo por WhatsApp" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuoteForm />
          </div>
        </div>
      </section>
    </main>
  );
}
