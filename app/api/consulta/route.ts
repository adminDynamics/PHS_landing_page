// Guarda las consultas del formulario de contacto en el CRM (tabla consultas_web del Supabase de PHS).
// Variables de entorno (Vercel → Settings → Environment Variables), sin NEXT_PUBLIC_:
//   CRM_SUPABASE_URL              URL del proyecto de Supabase de PHS
//   CRM_SUPABASE_PUBLISHABLE_KEY  clave publishable (anon) de ese proyecto. Nunca la service_role.
import { NextResponse } from "next/server"

export const runtime = "nodejs"

const texto = (v: unknown, max: number) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null)

export async function POST(req: Request) {
  const url = process.env.CRM_SUPABASE_URL
  const key = process.env.CRM_SUPABASE_PUBLISHABLE_KEY
  if (!url || !key) return NextResponse.json({ ok: false, error: "sin_configurar" }, { status: 503 })

  const d = (await req.json().catch(() => ({}))) as Record<string, unknown>
  // Campo trampa: las personas no lo ven; si viene completo es un robot. Se responde ok sin guardar.
  if (texto(d.sitio_web, 200)) return NextResponse.json({ ok: true })

  const nombre = texto(d.nombre, 120)
  const email = texto(d.email, 160)
  if (!nombre || !email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ ok: false, error: "datos" }, { status: 400 })
  }

  const r = await fetch(`${url.replace(/\/$/, "")}/rest/v1/consultas_web`, {
    method: "POST",
    headers: { apikey: key, authorization: `Bearer ${key}`, "content-type": "application/json", prefer: "return=minimal" },
    body: JSON.stringify({
      nombre,
      empresa: texto(d.empresa, 160),
      email: email.toLowerCase(),
      telefono: texto(d.telefono, 60),
      mensaje: texto(d.mensaje, 4000),
      metodo_preferido: null, // el formulario no lo pregunta
      utm_source: texto(d.utm_source, 120),
      referrer: texto(d.referrer, 300),
    }),
  })
  if (!r.ok) {
    console.error("No se pudo guardar la consulta en el CRM", r.status, await r.text().catch(() => ""))
    return NextResponse.json({ ok: false, error: "guardar" }, { status: 502 })
  }
  return NextResponse.json({ ok: true })
}
