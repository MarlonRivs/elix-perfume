import type { Metadata } from "next";
import { Cormorant_Garamond, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/cart/cart-context";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { Toaster } from "sonner";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Elix | Contratipos premium",
  description:
    "Fragancias inspiradas en las marcas más exclusivas del mundo. La misma experiencia olfativa, a tu alcance.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${playfair.variable} ${cormorant.variable} h-full antialiased`}
    >
      <body
        className={`${cormorant.className} min-h-full flex flex-col bg-elix-green text-elix-bone`}
      >
        <CartProvider>
          <SiteHeader />
          <div className="flex flex-1 flex-col">{children}</div>
          <SiteFooter />
          <Toaster 
            position="bottom-left" 
            toastOptions={{
              className: "bg-elix-card border border-elix-gold/20 text-elix-bone font-display text-[12px]",
            }}
          />
        </CartProvider>
      </body>
    </html>
  );
}
