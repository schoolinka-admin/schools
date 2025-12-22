import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";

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
        <div className="flex min-h-screen">
            <Sidebar />
            <main className="flex-1 pl-72 transition-all duration-300">
                <div className="mx-auto max-w-7xl p-8 lg:p-12">
                  {children}
                </div>
            </main>
        </div>
      </body>
    </html>
  );
}
