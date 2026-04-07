"use client";

import { useEffect } from "react";
import { ConsultForm } from "@/components/consult-form";
import { useCart } from "@/components/cart/cart-context";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: Props) {
  const { lines, setLineQuantity, removeLine, clearCart } = useCart();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex justify-end">
      <button
        type="button"
        className="absolute inset-0 bg-black/50"
        aria-label="Cerrar carrito"
        onClick={onClose}
      />
      <aside
        className="relative flex h-full w-full max-w-md flex-col border-l border-elix-gold/25 bg-elix-green shadow-xl"
        role="dialog"
        aria-modal="true"
        aria-labelledby="cart-title"
      >
        <div className="flex items-center justify-between border-b border-elix-gold/20 px-4 py-4">
          <h2
            id="cart-title"
            className="font-display text-xl font-semibold text-elix-gold"
          >
            Carrito
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded px-2 py-1 text-elix-bone hover:bg-elix-gold/10"
            aria-label="Cerrar"
          >
            <span aria-hidden className="text-lg leading-none">
              &times;
            </span>
          </button>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-4">
          {lines.length === 0 ? (
            <p className="text-sm text-elix-bone/80">
              Tu carrito está vacío. Añade fragancias desde el catálogo.
            </p>
          ) : (
            <ul className="flex flex-col gap-4">
              {lines.map((line) => (
                <li
                  key={line.perfumeId}
                  className="rounded-lg border border-elix-gold/20 p-3"
                >
                  <div className="flex justify-between gap-2">
                    <p className="font-medium text-elix-bone">{line.name}</p>
                    <button
                      type="button"
                      onClick={() => removeLine(line.perfumeId)}
                      className="shrink-0 text-xs text-elix-gold/80 uppercase underline"
                    >
                      Quitar
                    </button>
                  </div>
                  <p className="mt-1 text-sm text-elix-gold">
                    ${line.price.toFixed(0)} / {line.sizeMl}ml
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center rounded border border-elix-gold/40">
                      <button
                        type="button"
                        className="px-2 py-1 text-elix-gold"
                        aria-label="Menos"
                        onClick={() =>
                          setLineQuantity(line.perfumeId, line.quantity - 1)
                        }
                      >
                        −
                      </button>
                      <span className="min-w-8 text-center text-sm tabular-nums">
                        {line.quantity}
                      </span>
                      <button
                        type="button"
                        className="px-2 py-1 text-elix-gold"
                        aria-label="Más"
                        onClick={() =>
                          setLineQuantity(line.perfumeId, line.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm font-medium text-elix-bone">
                      Subtotal: $
                      {(line.price * line.quantity).toFixed(0)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-elix-gold/20 px-4 py-4">
          <p className="mb-3 text-sm text-elix-bone">
            Total estimado:{" "}
            <span className="font-semibold text-elix-gold">
              $
              {lines
                .reduce((s, l) => s + l.price * l.quantity, 0)
                .toFixed(0)}
            </span>
          </p>
          <ConsultForm
            lines={lines}
            onSuccess={() => {
              clearCart();
            }}
          />
        </div>
      </aside>
    </div>
  );
}
