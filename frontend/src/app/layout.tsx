import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import type { ReactNode } from "react";
import { MotionProvider } from "@/components/providers/motion-provider";
import { DevRoleSwitcher } from "@/components/features/dev-role-switcher";
import { ToastProvider } from "@/components/ui/toast";
import "./globals.css";

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Amfida — Find. Trust. Move in.",
    template: "%s | Amfida",
  },
  description:
    "Find off-campus student hostels from verified agents and pay inspection fees held until you confirm the listing is honest.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${montserrat.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-body text-foreground">
        <MotionProvider>
          <ToastProvider>
            {children}
            {process.env.NODE_ENV === "development" ? (
              <DevRoleSwitcher />
            ) : null}
          </ToastProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
