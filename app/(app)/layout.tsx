import React from "react";
import { DesktopSidebar } from "@/components/navigation/desktop-sidebar";
import { DesktopTopbar } from "@/components/navigation/desktop-topbar";
import { MobileHeader } from "@/components/navigation/mobile-header";
import { MobileBottomDock } from "@/components/navigation/mobile-bottom-dock";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Desktop Sidebar */}
      <DesktopSidebar />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Mobile Header */}
        <MobileHeader />

        {/* Desktop Topbar */}
        <DesktopTopbar />

        {/* Scrollable Page Body */}
        <main className="flex-1 p-4 md:p-6 lg:p-8 max-w-7xl mx-auto w-full pb-24 md:pb-8">
          {children}
        </main>

        {/* Mobile Floating Bottom Dock */}
        <MobileBottomDock />
      </div>
    </div>
  );
}

