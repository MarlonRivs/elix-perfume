"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { useCart } from "@/components/cart/cart-context";

const nav = [
  { href: "/perfumes", label: "CATÁLOGO" },
  { href: "#nosotros", label: "NOSOTROS" },
  { href: "#contacto", label: "CONTACTO" },
];

export function SiteHeader() {
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 right-0 left-0 z-50 border-b border-elix-gold/15 bg-elix-green/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-3 text-elix-gold no-underline"
          >
            <Image
              src="/assets/images/elix.svg"
              alt="Elix"
              width={44}
              height={44}
              className="h-10 w-10 shrink-0"
              priority
            />
            <div className="min-w-0 leading-tight">
              <span className="font-display text-2xl font-semibold tracking-tight">
                Elix
              </span>
              <p className="text-[0.65rem] font-medium tracking-[0.2em] uppercase sm:text-xs">
                Tu nueva obsesión
              </p>
            </div>
          </Link>

          <nav
            className="hidden items-center gap-8 text-sm font-medium tracking-[0.15em] uppercase md:flex"
            aria-label="Principal"
          >
            {nav.map((item) => (
              item.href.startsWith("/") ? (
                <Link
                  key={item.href}
                  href={item.href}
                  className="text-elix-gold transition-opacity hover:opacity-80"
                >
                  {item.label}
                </Link>
              ) : (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-elix-gold transition-opacity hover:opacity-80"
                >
                  {item.label}
                </a>
              )
            ))}
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative text-elix-gold transition-opacity hover:opacity-80"
              aria-label="Abrir carrito"
            >
              Carrito
              {totalItems > 0 ? (
                <span className="absolute -top-2 -right-4 flex h-5 min-w-5 items-center justify-center rounded-full bg-elix-gold px-1 text-[10px] font-semibold text-elix-green">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              ) : null}
            </button>
          </nav>

          <div className="flex items-center gap-2 md:hidden">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative rounded border border-elix-gold/50 px-3 py-1.5 text-xs font-medium tracking-wider text-elix-gold uppercase"
            >
              Carrito
              {totalItems > 0 ? (
                <span className="absolute -top-2 -right-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-elix-gold px-1 text-[10px] font-semibold text-elix-green">
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              ) : null}
            </button>
          </div>
        </div>

        <nav
          className="flex justify-center gap-5 border-t border-elix-gold/10 px-4 py-2 text-[0.65rem] font-medium tracking-[0.12em] uppercase md:hidden"
          aria-label="Principal móvil"
        >
          {nav.map((item) => (
            item.href.startsWith("/") ? (
              <Link
                key={item.href}
                href={item.href}
                className="text-elix-gold/95"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className="text-elix-gold/95"
              >
                {item.label}
              </a>
            )
          ))}
        </nav>
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
