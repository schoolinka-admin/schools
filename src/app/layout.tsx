import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";


const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Schoolinka School Dashboard",
  description: "Manage teachers and track progress",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-gray-50/50">
      <body
        className={`${montserrat.variable} antialiased text-slate-600 h-full font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
