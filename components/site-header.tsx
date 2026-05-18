"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { CartDrawer } from "@/components/cart/cart-drawer";
import { useCart } from "@/components/cart/cart-context";
import { ShoppingBag, Menu, X } from "lucide-react";

const nav = [
  { href: "/", label: "INICIO" },
  { href: "/perfumes", label: "CATÁLOGO" },
  { href: "/nosotros", label: "NOSOTROS" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { totalItems } = useCart();
  const [cartOpen, setCartOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // NO mostrar header en rutas de admin y login
  if (pathname.startsWith('/admin') || pathname === '/login') {
    return null;
  }

  useEffect(() => {
    if (totalItems > 0) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 500);
      return () => clearTimeout(timer);
    }
  }, [totalItems]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header 
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          isScrolled 
            ? "py-3 bg-elix-green/95 backdrop-blur-xl border-b border-elix-gold/20 shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)]" 
            : "py-6 bg-transparent"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 sm:px-10">
          {/* Logo Section */}
          <Link
            href="/"
            className="group flex items-center gap-4 text-elix-gold no-underline transition-transform hover:scale-[1.02]"
          >
            <div className="relative h-12 w-12 flex-shrink-0">
              <div className="absolute inset-0 rounded-full bg-elix-gold/10 blur-lg group-hover:bg-elix-gold/20 transition-all" />
              <Image
                src="/assets/images/elix.svg"
                alt="Elix Logo"
                fill
                className="relative h-full w-full object-contain"
                priority
              />
            </div>
            <div className="hidden sm:block leading-none">
              <span className="font-display text-3xl font-bold tracking-tight block">
                Elix
              </span>
              <span className="text-[0.6rem] font-black tracking-[0.4em] uppercase text-elix-gold/60">
                Perfumería
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden items-center gap-10 lg:flex"
            aria-label="Principal"
          >
            <div className="flex items-center gap-8 border-r border-elix-gold/10 pr-8">
              {nav.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative text-[0.75rem] font-bold tracking-[0.25em] transition-all group ${
                      isActive ? "text-elix-gold" : "text-elix-bone/70 hover:text-elix-gold"
                    }`}
                  >
                    {item.label}
                    <span className={`absolute -bottom-1 left-0 h-px bg-elix-gold transition-all ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`} />
                  </Link>
                );
              })}
              {/* Special case for Contacto which is an anchor in Nosotros */}
              <Link
                href="/nosotros#contacto"
                className={`relative text-[0.75rem] font-bold tracking-[0.25em] transition-all group ${
                  pathname === "/nosotros" && typeof window !== 'undefined' && window.location.hash === '#contacto'
                    ? "text-elix-gold" 
                    : "text-elix-bone/70 hover:text-elix-gold"
                }`}
              >
                CONTACTO
                <span className={`absolute -bottom-1 left-0 h-px bg-elix-gold transition-all w-0 group-hover:w-full`} />
              </Link>
            </div>
            
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={`group relative flex h-12 w-12 items-center justify-center rounded-full bg-elix-gold/5 border border-elix-gold/20 transition-all hover:bg-elix-gold hover:border-elix-gold ${
                isAnimating ? "animate-bounce shadow-[0_0_20px_rgba(212,175,55,0.4)] scale-110" : ""
              }`}
              aria-label="Abrir carrito"
            >
              <ShoppingBag className={`w-5 h-5 text-elix-gold transition-colors group-hover:text-elix-green ${
                isAnimating ? "animate-pulse" : ""
              }`} />
              {totalItems > 0 && (
                <span className={`absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-elix-bone text-[10px] font-black text-elix-green shadow-xl transition-all ${
                  isAnimating ? "scale-125 bg-elix-gold text-elix-green" : "animate-in zoom-in"
                }`}>
                  {totalItems > 99 ? "99+" : totalItems}
                </span>
              )}
            </button>
          </nav>

          {/* Mobile Actions */}
          <div className="flex items-center gap-4 lg:hidden">
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full border border-elix-gold/30 bg-elix-gold/5 text-elix-gold transition-all ${
                isAnimating ? "animate-bounce scale-110 border-elix-gold" : ""
              }`}
              aria-label="Abrir carrito"
            >
              <ShoppingBag className={`w-5 h-5 ${isAnimating ? "animate-pulse" : ""}`} />
              {totalItems > 0 && (
                <span className={`absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-elix-gold text-[9px] font-bold text-elix-green transition-all ${
                  isAnimating ? "scale-125" : ""
                }`}>
                  {totalItems}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-elix-gold"
              aria-label="Menú móvil"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

          {/* Mobile Menu Dropdown */}
        {mobileMenuOpen && (
          <nav className="lg:hidden bg-elix-green/98 backdrop-blur-md border-t border-elix-gold/10 px-6 py-8 animate-in slide-in-from-top duration-300">
            <ul className="flex flex-col gap-4">
              {nav.concat([{ href: "/nosotros#contacto", label: "CONTACTO" }]).map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`text-lg font-display tracking-wide py-2 transition-colors block ${
                        isActive ? "text-elix-gold border-l-2 border-elix-gold pl-4" : "text-elix-bone/80 hover:text-elix-gold"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
}
