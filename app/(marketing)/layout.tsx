import React from "react";
import { LandingNavbar } from "@/components/landing/landing-navbar";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-background selection:bg-primary/20 selection:text-primary">
      <LandingNavbar />
      <main className="flex-1 pt-16">{children}</main>
    </div>
  );
}

