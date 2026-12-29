import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";

/**
 * Route group (public): wraps every public page with the site chrome
 * (navbar + footer). Route groups do not affect the URL, so
 * app/(public)/page.tsx still serves "/".
 */
export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 flex-col">{children}</main>
      <Footer />
    </>
  );
}
