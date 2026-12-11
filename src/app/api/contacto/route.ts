import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  nombre: z.string().min(2, "Ingresa tu nombre o empresa."),
  telefono: z.string().min(6, "Ingresa un teléfono o WhatsApp válido."),
  correo: z.string().email("Correo inválido.").optional().or(z.literal("")),
  tipoCliente: z.string(),
  servicio: z.string(),
  cobertura: z.string(),
  mensaje: z.string().min(5, "Cuéntanos brevemente qué necesitas."),
  aceptaPolitica: z.literal(true, {
    errorMap: () => ({ message: "Debes aceptar la política de datos." }),
  }),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Datos inválidos." },
        { status: 400 }
      );
    }

    // Aquí puedes conectar Resend, SendGrid, un webhook o guardar en base de datos
    console.log("Nuevo lead Electroremodelaciones JD SAS:", parsed.data);

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Error al procesar la solicitud." }, { status: 500 });
  }
}
