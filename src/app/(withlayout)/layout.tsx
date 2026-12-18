// "use client";

// import Header from "@/components/ui/Header";
// import Sidebar from "@/components/ui/Sidebar";

// const DashboardLayout = ({ children }: { children: React.ReactNode }) => (
//   <div className="flex h-screen overflow-hidden bg-slate-50">
//     {/* Sidebar stays fixed; it scrolls itself if its menu is long */}
//     <aside className="flex h-full w-72 shrink-0 flex-col overflow-y-auto">
//       <Sidebar />
//     </aside>

//     {/* Main column */}
//     <div className="flex min-h-0 min-w-0 flex-1 flex-col">
//       <div className="shrink-0">
//         <Header />
//       </div>

//       {/* Only scroll container on the page */}
//       <main className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden">
//         {children}
//       </main>
//     </div>
//   </div>
// );

// export default DashboardLayout;


"use client";

import { useCallback, useEffect, useState } from "react";
import Header from "@/components/ui/Header";
import Sidebar from "@/components/ui/Sidebar";

const DashboardLayout = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const closeSidebar = useCallback(() => {
    setIsSidebarOpen(false);
  }, []);

  const openSidebar = useCallback(() => {
    setIsSidebarOpen(true);
  }, []);

  // Lock background scrolling while the mobile sidebar is open.
  useEffect(() => {
    document.body.style.overflow = isSidebarOpen ? "hidden" : "";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleEscape);
    };
  }, [isSidebarOpen, closeSidebar]);

  return (
    <div className="flex h-dvh w-full overflow-hidden bg-slate-50">
      {/* Mobile backdrop */}
      {isSidebarOpen && (
        <button
          type="button"
          aria-label="Close navigation menu"
          onClick={closeSidebar}
          className="fixed inset-0 z-40 bg-slate-950/60 backdrop-blur-[2px] md:hidden"
        />
      )}

      {/* Sidebar: overlay on mobile, fixed-width column on desktop */}
      <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />

      {/* Main application area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden">
        <Header onMenuClick={openSidebar} />

        {/* Main page scroll container */}
        <main className="min-h-0 min-w-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-y-contain">
          {children}
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
