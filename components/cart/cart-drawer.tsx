"use client";

import { useEffect, useState } from "react";
import { ConsultForm } from "@/components/consult-form";
import { useCart } from "@/components/cart/cart-context";
import { X, ShoppingBag, Trash2, Plus, Minus, CreditCard } from "lucide-react";

type Props = {
  open: boolean;
  onClose: () => void;
};

export function CartDrawer({ open, onClose }: Props) {
  const { lines, setLineQuantity, removeLine, clearCart } = useCart();
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") handleClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      onClose();
      setIsClosing(false);
    }, 300);
  };

  if (!open && !isClosing) return null;

  const totalPrice = lines.reduce((s, l) => s + l.price * l.quantity, 0);

  return (
    <div className="fixed inset-0 z-[100] flex justify-end overflow-hidden">
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-elix-green/80 backdrop-blur-sm transition-opacity duration-300 ${
          isClosing ? "opacity-0" : "opacity-100"
        }`}
        onClick={handleClose}
      />

      {/* Drawer Content */}
      <aside
        className={`relative flex h-full w-full max-w-md flex-col border-l border-elix-gold/20 bg-elix-green shadow-2xl transition-transform duration-300 ease-out ${
          isClosing ? "translate-x-full" : "translate-x-0"
        }`}
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-elix-gold/10 px-6 py-6 bg-elix-card/30">
          <div className="flex items-center gap-3">
            <div className="relative">
              <ShoppingBag className="w-6 h-6 text-elix-gold" />
              {lines.length > 0 && (
                <span className="absolute -top-2 -right-2 flex h-4 w-4 items-center justify-center rounded-full bg-elix-gold text-[10px] font-bold text-elix-green">
                  {lines.length}
                </span>
              )}
            </div>
            <h2 className="font-display text-2xl font-semibold tracking-tight text-elix-bone">
              Tu Selección
            </h2>
          </div>
          <button
            onClick={handleClose}
            className="rounded-full p-2 text-elix-gold/50 hover:bg-elix-gold/10 hover:text-elix-gold transition-all"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-6 py-8 custom-scrollbar">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center space-y-4 opacity-40">
              <ShoppingBag className="w-16 h-16 text-elix-gold/30" />
              <p className="text-center font-light text-elix-bone italic">
                Aún no has descubierto tu próxima esencia favorita.
              </p>
            </div>
          ) : (
            <div className="space-y-6 pb-20 sm:pb-0">
              {lines.map((line) => (
                <div
                  key={line.perfumeId}
                  className="group relative flex flex-col space-y-4 rounded-2xl border border-elix-gold/10 bg-elix-card/20 p-5 transition-all hover:border-elix-gold/30 hover:bg-elix-card/40"
                >
                  <div className="flex justify-between items-start gap-4">
                    <div className="space-y-1">
                      <h3 className="font-display text-xl text-elix-gold leading-tight">
                        {line.name}
                      </h3>
                      <p className="text-[10px] font-bold tracking-widest text-elix-bone/40 uppercase">
                        {line.sizeMl}ml — Extracto de Perfume
                      </p>
                    </div>
                    <button
                      onClick={() => removeLine(line.perfumeId)}
                      className="text-elix-gold/30 hover:text-red-400 transition-colors"
                      aria-label="Eliminar"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-4">
                      <div className="flex items-center rounded-lg border border-elix-gold/20 bg-elix-green/40 p-1">
                        <button
                          className="p-1.5 text-elix-gold/70 hover:text-elix-gold transition-colors disabled:opacity-20"
                          disabled={line.quantity <= 1}
                          onClick={() => setLineQuantity(line.perfumeId, line.quantity - 1)}
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="min-w-[2rem] text-center text-sm font-bold tabular-nums text-elix-bone">
                          {line.quantity}
                        </span>
                        <button
                          className="p-1.5 text-elix-gold/70 hover:text-elix-gold transition-colors"
                          onClick={() => setLineQuantity(line.perfumeId, line.quantity + 1)}
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-elix-bone/40 uppercase tracking-tighter mb-0.5">Subtotal</p>
                      <p className="font-display text-lg text-elix-bone">
                        ${(line.price * line.quantity).toFixed(0)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        {lines.length > 0 && (
          <div className="mt-auto border-t border-elix-gold/20 bg-elix-card/50 p-4 space-y-3 sm:p-6 sm:space-y-6">
            <div className="flex items-center justify-between">
              <div className="space-y-0.5">
                <p className="text-[9px] font-bold tracking-[0.3em] text-elix-gold uppercase sm:text-[10px]">Inversión Total</p>
                <p className="text-xl font-display text-elix-bone tracking-tight sm:text-3xl">
                  ${totalPrice.toFixed(0)}
                </p>
              </div>
              <CreditCard className="w-5 h-5 text-elix-gold/20 sm:w-8 sm:h-8" />
            </div>
            
            <div className="max-h-[35vh] overflow-y-auto pr-1 custom-scrollbar sm:max-h-none sm:overflow-visible sm:pr-0">
              <ConsultForm
                lines={lines}
                onSuccess={() => {
                  clearCart();
                  handleClose();
                }}
              />
            </div>
            
            <p className="text-[9px] text-center text-elix-bone/30 uppercase tracking-widest italic hidden sm:block">
              * El total final será confirmado durante la consulta personalizada.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}
