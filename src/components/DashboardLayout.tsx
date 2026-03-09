import { useState } from "react";
import { AppSidebar } from "./AppSidebar";
import { TopNavbar } from "./TopNavbar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <AppSidebar />
      <div className="transition-all duration-300 ml-[240px] peer-collapsed:ml-[68px]">
        <TopNavbar />
        <main className="p-6 animate-fade-in">{children}</main>
      </div>
    </div>
  );
}
