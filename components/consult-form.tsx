"use client";

import { useState } from "react";
import type { CartLine } from "@/components/cart/cart-context";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";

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

  const formatPhone = (value: string) => {
    const digits = value.replace(/\D/g, "");
    if (digits.length <= 4) {
      return digits;
    } else {
      return `${digits.slice(0, 4)}-${digits.slice(4, 8)}`;
    }
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhone(e.target.value);
    if (formatted.replace("-", "").length <= 8) {
      setCustomerPhone(formatted);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (lines.length === 0) {
      setMessage("Añade productos al carrito antes de enviar.");
      setStatus("err");
      return;
    }

    if (customerPhone.replace("-", "").length < 8) {
      setMessage("El número de teléfono debe tener 8 dígitos.");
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
      setMessage("¡Pedido enviado! Redirigiendo a WhatsApp...");
      
      // WhatsApp redirection
      const phone = "50377337519"; 
      const itemsList = lines.map(l => `- ${l.name} (${l.sizeMl}ml) x${l.quantity}`).join("\n");
      
      const waMessage = `Hola, mi nombre es ${customerName.trim()}.\n\nMe gustaría realizar un pedido de los siguientes perfumes:\n\n${itemsList}${notes.trim() ? `\n\nNotas adicionales: ${notes.trim()}` : ""}\n\nQuedo atento(a) a su respuesta para coordinar los detalles.`;
      
      const waUrl = `https://api.whatsapp.com/send?phone=${phone}&text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, "_blank");

      // Clear form
      setCustomerName("");
      setCustomerEmail("");
      setCustomerPhone("");
      setNotes("");
      
      setTimeout(() => {
        onSuccess();
        setStatus("idle");
        setMessage("");
      }, 2000);
    } catch (err) {
      setStatus("err");
      setMessage(
        err instanceof Error ? err.message : "Error al enviar el pedido.",
      );
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:gap-4">
        <div className="space-y-1">
          <label htmlFor="customer_name" className="text-[9px] font-bold tracking-widest text-elix-gold/60 uppercase ml-1 sm:text-[10px]">
            Nombre Completo
          </label>
          <input
            id="customer_name"
            name="customer_name"
            required
            placeholder="Ej. Juan Pérez"
            autoComplete="name"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            className="w-full rounded-xl border border-elix-gold/10 bg-elix-green/40 px-3 py-2 text-sm text-elix-bone placeholder:text-elix-bone/20 outline-none transition-all focus:border-elix-gold/40 focus:bg-elix-green/60 sm:px-4 sm:py-3"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
          <div className="space-y-1">
            <label htmlFor="customer_email" className="text-[9px] font-bold tracking-widest text-elix-gold/60 uppercase ml-1 sm:text-[10px]">
              Email
            </label>
            <input
              id="customer_email"
              name="customer_email"
              type="email"
              required
              placeholder="juan@ejemplo.com"
              autoComplete="email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
              className="w-full rounded-xl border border-elix-gold/10 bg-elix-green/40 px-3 py-2 text-sm text-elix-bone placeholder:text-elix-bone/20 outline-none transition-all focus:border-elix-gold/40 focus:bg-elix-green/60 sm:px-4 sm:py-3"
            />
          </div>
          <div className="space-y-1">
            <label htmlFor="customer_phone" className="text-[9px] font-bold tracking-widest text-elix-gold/60 uppercase ml-1 sm:text-[10px]">
              WhatsApp
            </label>
            <input
              id="customer_phone"
              name="customer_phone"
              type="tel"
              required
              placeholder="7777-7777"
              autoComplete="tel"
              value={customerPhone}
              onChange={handlePhoneChange}
              className="w-full rounded-xl border border-elix-gold/10 bg-elix-green/40 px-3 py-2 text-sm text-elix-bone placeholder:text-elix-bone/20 outline-none transition-all focus:border-elix-gold/40 focus:bg-elix-green/60 sm:px-4 sm:py-3"
            />
          </div>
        </div>

        <div className="space-y-1">
          <label htmlFor="notes" className="text-[9px] font-bold tracking-widest text-elix-gold/60 uppercase ml-1 sm:text-[10px]">
            Notas Especiales
          </label>
          <textarea
            id="notes"
            name="notes"
            rows={1}
            placeholder="Alguna preferencia..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full resize-none rounded-xl border border-elix-gold/10 bg-elix-green/40 px-3 py-2 text-sm text-elix-bone placeholder:text-elix-bone/20 outline-none transition-all focus:border-elix-gold/40 focus:bg-elix-green/60 sm:px-4 sm:py-3 sm:rows-2"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={status === "loading" || status === "ok"}
        className={`group relative w-full overflow-hidden rounded-full py-3 text-[10px] font-bold tracking-[0.2em] uppercase transition-all active:scale-95 disabled:opacity-70 sm:py-4 sm:text-sm ${
          status === "ok" 
            ? "bg-green-500 text-white" 
            : "bg-elix-gold text-elix-green hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] hover:bg-elix-bone"
        }`}
      >
        <div className="flex items-center justify-center gap-2">
          {status === "loading" ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Procesando...</span>
            </>
          ) : status === "ok" ? (
            <>
              <CheckCircle2 className="w-4 h-4" />
              <span>Pedido realizado</span>
            </>
          ) : (
            <>
              <Send className="w-4 h-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              <span>Realizar Pedido</span>
            </>
          )}
        </div>
      </button>

      {message && status !== "ok" && (
        <div className={`flex items-center gap-2 rounded-lg px-4 py-3 text-xs font-medium animate-in fade-in slide-in-from-top-2 ${
          status === "err" ? "bg-red-500/10 text-red-400 border border-red-500/20" : "bg-elix-gold/10 text-elix-gold border border-elix-gold/20"
        }`}>
          {status === "err" ? <AlertCircle className="w-4 h-4 shrink-0" /> : <CheckCircle2 className="w-4 h-4 shrink-0" />}
          <span>{message}</span>
        </div>
      )}
    </form>
  );
}
