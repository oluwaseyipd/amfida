import type { ReactNode } from "react";
import { Navbar } from "@/components/features/navbar";
import { Footer } from "@/components/features/footer";

export default function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
