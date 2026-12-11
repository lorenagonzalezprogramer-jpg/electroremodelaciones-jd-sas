import { NextResponse } from "next/server";
import { z } from "zod";
import db from "@/lib/db";

const cotizacionSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresa tu nombre o empresa"),
  telefono: z.string().trim().min(7, "Ingresa un teléfono o WhatsApp válido"),
  correo: z.string().trim().email("Correo inválido").optional().or(z.literal("")),
  tipoCliente: z.string().trim().min(1),
  servicio: z.string().trim().min(1),
  cobertura: z.string().trim().min(1),
  mensaje: z.string().trim().min(5, "Cuéntanos brevemente qué necesitas"),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = cotizacionSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Datos inválidos" },
        { status: 400 }
      );
    }

    const { nombre, telefono, correo, tipoCliente, servicio, cobertura, mensaje } = parsed.data;

    const stmt = db.prepare(`
      INSERT INTO cotizaciones (nombre, telefono, correo, tipo_cliente, servicio, cobertura, mensaje)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `);

    const result = stmt.run(
      nombre,
      telefono,
      correo || null,
      tipoCliente,
      servicio,
      cobertura,
      mensaje
    );

    return NextResponse.json(
      { ok: true, id: result.lastInsertRowid, message: "Solicitud guardada correctamente." },
      { status: 201 }
    );
  } catch (err) {
    console.error("Error guardando cotización:", err);
    return NextResponse.json(
      { error: "No se pudo guardar la solicitud en la base de datos." },
      { status: 500 }
    );
  }
}

export async function GET() {
  try {
    const rows = db
      .prepare("SELECT * FROM cotizaciones ORDER BY id DESC LIMIT 50")
      .all();
    return NextResponse.json({ cotizaciones: rows });
  } catch (err) {
    console.error("Error consultando cotizaciones:", err);
    return NextResponse.json({ error: "Error al consultar cotizaciones." }, { status: 500 });
  }
}
