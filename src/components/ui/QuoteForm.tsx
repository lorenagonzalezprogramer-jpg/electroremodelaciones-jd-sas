"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function QuoteForm() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [correo, setCorreo] = useState("");
  const [tipoCliente, setTipoCliente] = useState("Hogar / Residencial");
  const [servicio, setServicio] = useState("Electricidad");
  const [cobertura, setCobertura] = useState("Bogotá");
  const [mensaje, setMensaje] = useState("");
  const [aceptaDatos, setAceptaDatos] = useState(false);

  const [loading, setLoading] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setSuccessMsg(null);
    setErrorMsg(null);

    if (!aceptaDatos) {
      setErrorMsg("Debes aceptar la política de tratamiento de datos personales.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/cotizaciones", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          nombre,
          telefono,
          correo,
          tipoCliente,
          servicio,
          cobertura,
          mensaje,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "No se pudo enviar la solicitud.");
      } else {
        setSuccessMsg("¡Listo! Tu solicitud quedó registrada y te contactaremos pronto.");
        setNombre("");
        setTelefono("");
        setCorreo("");
        setMensaje("");
        setAceptaDatos(false);
      }
    } catch {
      setErrorMsg("Error de conexión al guardar la solicitud.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4 sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Nombre completo *
          </label>
          <input
            type="text"
            required
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            placeholder="Tu nombre o empresa"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Teléfono / WhatsApp *
          </label>
          <input
            type="tel"
            required
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            placeholder="Ej. 310 229 4121"
            className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Tipo de cliente
          </label>
          <select
            value={tipoCliente}
            onChange={(e) => setTipoCliente(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
          >
            <option>Hogar / Residencial</option>
            <option>Empresa / Local / Oficina</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Servicio de interés
          </label>
          <select
            value={servicio}
            onChange={(e) => setServicio(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
          >
            <option>Electricidad</option>
            <option>Remodelaciones</option>
            <option>Seguridad</option>
            <option>Proyecto integral</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-800 mb-1">
            Cobertura
          </label>
          <select
            value={cobertura}
            onChange={(e) => setCobertura(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
          >
            <option>Bogotá</option>
            <option>Nivel nacional</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-800 mb-1">
          Correo electrónico
        </label>
        <input
          type="email"
          value={correo}
          onChange={(e) => setCorreo(e.target.value)}
          placeholder="correo@ejemplo.com"
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
        />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-800 mb-1">
          Mensaje *
        </label>
        <textarea
          rows={4}
          required
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
          placeholder="Cuéntanos brevemente qué necesitas (ej. remodelar un espacio, revisar/ampliar instalación eléctrica o instalar seguridad) y cuándo te gustaría avanzar."
          className="w-full rounded-lg border border-slate-300 px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-hidden"
        />
      </div>

      <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
        <input
          type="checkbox"
          checked={aceptaDatos}
          onChange={(e) => setAceptaDatos(e.target.checked)}
          className="mt-0.5 rounded border-slate-300"
        />
        <span>
          Acepto la{" "}
          <a href="/politica-de-privacidad" className="underline text-slate-800 hover:text-blue-700">
            política de tratamiento de datos personales
          </a>
          .
        </span>
      </label>

      {errorMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-700">
          <AlertCircle className="h-4 w-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {successMsg && (
        <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{successMsg}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={loading}
        className="flex w-full items-center justify-center gap-2 rounded-lg bg-slate-950 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-blue-700 disabled:opacity-60"
      >
        {loading && <Loader2 className="h-4 w-4 animate-spin" />}
        <span>{loading ? "Guardando..." : "Enviar solicitud"}</span>
      </button>
    </form>
  );
}
