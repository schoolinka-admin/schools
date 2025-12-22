import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "../globals.css";
import Link from "next/link";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Schoolinka School Dashboard - Authentication",
  description: "Sign in to your school dashboard",
};

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-gray-50">
      <body
        className={`${montserrat.variable} antialiased text-slate-600 h-full font-sans`}
      >
        <div className="flex min-h-screen flex-col">
          {/* Header */}
          <header className="border-b border-gray-200 bg-white">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <div className="flex h-16 items-center justify-between">
                <Link href="/" className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-white font-bold text-lg shadow-sm">
                    S
                  </div>
                  <span className="font-bold text-lg text-secondary">Schoolinka</span>
                </Link>
                <div className="text-sm text-gray-500">
                  School Dashboard
                </div>
              </div>
            </div>
          </header>

          {/* Main Content */}
          <main className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
            {children}
          </main>

          {/* Footer */}
          <footer className="border-t border-gray-200 bg-white py-4">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <p className="text-center text-xs text-gray-500">
                &copy; {new Date().getFullYear()} Schoolinka Inc. All rights reserved.
              </p>
            </div>
          </footer>
        </div>
      </body>
    </html>
  );
}

