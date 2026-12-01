"use client";

import Header from "@/components/ui/Header";
import Sidebar from "@/components/ui/Sidebar";

const DashboardLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="flex h-screen overflow-hidden bg-slate-50">
    {/* Sidebar stays fixed; it scrolls itself if its menu is long */}
    <aside className="flex h-full w-72 shrink-0 flex-col overflow-y-auto">
      <Sidebar />
    </aside>

    {/* Main column */}
    <div className="flex min-h-0 min-w-0 flex-1 flex-col">
      <div className="shrink-0">
        <Header />
      </div>

      {/* Only scroll container on the page */}
      <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
        {children}
      </main>
    </div>
  </div>
);

export default DashboardLayout;