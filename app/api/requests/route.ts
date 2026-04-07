import { createClient } from "@supabase/supabase-js";
import { NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/admin";

type Body = {
  customer_name?: string;
  customer_email?: string;
  customer_phone?: string;
  notes?: string | null;
  items?: { perfume_id?: number; quantity?: number }[];
};

function getInsertClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) {
    return null;
  }
  const admin = createAdminClient();
  if (admin) {
    return admin;
  }
  const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!anon) {
    return null;
  }
  return createClient(url, anon, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export async function POST(request: Request) {
  let body: Body;
  try {
    body = (await request.json()) as Body;
  } catch {
    return NextResponse.json({ error: "Cuerpo inválido." }, { status: 400 });
  }

  const name = body.customer_name?.trim();
  const email = body.customer_email?.trim();
  const phone = body.customer_phone?.trim();
  const notes = body.notes?.trim() || null;
  const items = Array.isArray(body.items) ? body.items : [];

  if (!name || !email || !phone) {
    return NextResponse.json(
      { error: "Nombre, correo y teléfono son obligatorios." },
      { status: 400 },
    );
  }

  if (items.length === 0) {
    return NextResponse.json(
      { error: "Debe incluir al menos un producto." },
      { status: 400 },
    );
  }

  const normalized = items
    .map((i) => ({
      perfume_id: Number(i.perfume_id),
      quantity: Number(i.quantity),
    }))
    .filter(
      (i) =>
        Number.isFinite(i.perfume_id) &&
        i.perfume_id > 0 &&
        Number.isFinite(i.quantity) &&
        i.quantity > 0,
    );

  if (normalized.length === 0) {
    return NextResponse.json(
      { error: "Ítems de carrito inválidos." },
      { status: 400 },
    );
  }

  const client = getInsertClient();
  if (!client) {
    return NextResponse.json(
      { error: "Servicio no configurado (Supabase)." },
      { status: 503 },
    );
  }

  const { data: reqRow, error: reqErr } = await client
    .from("requests")
    .insert({
      customer_name: name,
      customer_email: email,
      customer_phone: phone,
      notes,
    })
    .select("id")
    .single();

  if (reqErr || !reqRow?.id) {
    console.error("requests insert", reqErr?.message);
    return NextResponse.json(
      { error: "No se pudo crear la solicitud." },
      { status: 500 },
    );
  }

  const requestId = Number(reqRow.id);
  if (!Number.isFinite(requestId)) {
    return NextResponse.json(
      { error: "Identificador de solicitud inválido." },
      { status: 500 },
    );
  }

  const rows = normalized.map((i) => ({
    request_id: requestId,
    perfume_id: i.perfume_id,
    quantity: i.quantity,
  }));

  const { error: itemsErr } = await client.from("request_items").insert(rows);

  if (itemsErr) {
    console.error("request_items insert", itemsErr.message);
    return NextResponse.json(
      { error: "No se pudieron guardar los productos de la solicitud." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true, request_id: requestId });
}
