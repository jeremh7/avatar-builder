import type { Metadata } from "next";
import { Macondo_Swash_Caps } from "next/font/google";
import "./globals.css";

const macondo = Macondo_Swash_Caps({
  variable: "--font-macondo",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Avatar Builder",
  description: "Crée et personnalise ton avatar",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${macondo.variable} h-full`}>
      <body className="min-h-full flex flex-col">
        {children}
      </body>
    </html>
  );
}
