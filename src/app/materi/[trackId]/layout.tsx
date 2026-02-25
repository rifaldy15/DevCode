"use client";

import React, { useState } from "react";
import { Menu } from "lucide-react";
import { MateriSidebar } from "@/components/layout/MateriSidebar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function TrackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-[calc(100vh-72px)] md:h-[calc(100vh-80px)] overflow-hidden bg-white dark:bg-slate-950">
      {/* Mobile Sidebar Toggle (Visible only when sidebar is closed on mobile) */}
      <div className="md:hidden fixed bottom-6 right-6 z-30">
        {!isSidebarOpen && (
          <Button
            size="icon"
            className="rounded-full shadow-xl w-14 h-14"
            onClick={() => setIsSidebarOpen(true)}>
            <Menu size={24} />
          </Button>
        )}
      </div>

      <MateriSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col md:ml-64 relative overflow-y-auto custom-scrollbar scroll-smooth">
        <div className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-8 py-8 md:py-12">
          {children}
        </div>

        {/* We place a smaller or standard footer at the bottom of the scroll area */}
        <div className="mt-auto border-t border-gray-100 dark:border-slate-800 bg-gray-50/50 dark:bg-slate-900/50 p-6 md:p-10">
          <div className="max-w-4xl mx-auto text-center text-sm text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} DevCode. Disusun untuk membantu
            developer Indonesia.
          </div>
        </div>
      </main>
    </div>
  );
}
