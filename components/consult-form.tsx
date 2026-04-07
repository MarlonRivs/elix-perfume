"use client";

import { useState } from "react";
import type { CartLine } from "@/components/cart/cart-context";

type Props = {
  lines: CartLine[];
  onSuccess: () => void;
};

export function ConsultForm({ lines, onSuccess }: Props) {
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "ok" | "err">(
    "idle",
  );
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) {
      setMessage("Añade productos al carrito antes de enviar.");
      setStatus("err");
      return;
    }
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customer_name: customerName.trim(),
          customer_email: customerEmail.trim(),
          customer_phone: customerPhone.trim(),
          notes: notes.trim() || null,
          items: lines.map((l) => ({
            perfume_id: l.perfumeId,
            quantity: l.quantity,
          })),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error ?? "No se pudo enviar la solicitud.");
      }
      setStatus("ok");
      setMessage("Solicitud registrada. Nos pondremos en contacto contigo.");
      onSuccess();
    } catch (err) {
      setStatus("err");
      setMessage(
        err instanceof Error ? err.message : "Error al enviar la solicitud.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-3">
      <div>
        <label htmlFor="customer_name" className="text-xs text-elix-bone/80">
          Nombre
        </label>
        <input
          id="customer_name"
          name="customer_name"
          required
          autoComplete="name"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="mt-1 w-full rounded border border-elix-gold/30 bg-elix-green px-3 py-2 text-elix-bone outline-none focus:border-elix-gold"
        />
      </div>
      <div>
        <label htmlFor="customer_email" className="text-xs text-elix-bone/80">
          Correo
        </label>
        <input
          id="customer_email"
          name="customer_email"
          type="email"
          required
          autoComplete="email"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          className="mt-1 w-full rounded border border-elix-gold/30 bg-elix-green px-3 py-2 text-elix-bone outline-none focus:border-elix-gold"
        />
      </div>
      <div>
        <label htmlFor="customer_phone" className="text-xs text-elix-bone/80">
          Teléfono
        </label>
        <input
          id="customer_phone"
          name="customer_phone"
          type="tel"
          required
          autoComplete="tel"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="mt-1 w-full rounded border border-elix-gold/30 bg-elix-green px-3 py-2 text-elix-bone outline-none focus:border-elix-gold"
        />
      </div>
      <div>
        <label htmlFor="notes" className="text-xs text-elix-bone/80">
          Notas (opcional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          className="mt-1 w-full resize-y rounded border border-elix-gold/30 bg-elix-green px-3 py-2 text-elix-bone outline-none focus:border-elix-gold"
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="mt-2 rounded border border-elix-gold py-3 text-sm font-medium tracking-wide text-elix-gold uppercase transition-colors hover:bg-elix-gold/10 disabled:opacity-50"
      >
        {status === "loading" ? "Enviando…" : "Solicitar consulta"}
      </button>
      {message ? (
        <p
          className={
            status === "ok" ? "text-sm text-elix-bone" : "text-sm text-red-300"
          }
          role="status"
        >
          {message}
        </p>
      ) : null}
    </form>
  );
}
