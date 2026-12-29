import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

// Brand typeface: self-hosted via next/font (zero layout shift, no CDN request)
const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "HashDelivery — Desarrollo web y soluciones digitales",
    template: "%s · HashDelivery",
  },
  description:
    "Agencia de desarrollo web y soluciones digitales. Diseño, código y estrategia para hacer crecer tu negocio en internet.",
};

// Root layout: only html/body concerns. Site chrome (navbar/footer) lives in
// the (public) route group layout, and /admin has its own shell.
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        {children}
      </body>
    </html>
  );
}
