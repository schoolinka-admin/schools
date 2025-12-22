import { Sidebar } from "@/components/Sidebar";
import { TopNav } from "@/components/TopNav";

export default function DashboardLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="flex min-h-screen">
      <Sidebar />
      <div className="flex-1 pl-72 transition-all duration-300 flex flex-col">
        <TopNav />
        <main className="flex-1 mx-auto w-full max-w-7xl p-8 lg:p-12">
          {children}
        </main>
      </div>
    </div>
  );
}

