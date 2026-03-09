import { AppSidebar } from "./AppSidebar";
import { TopNavbar } from "./TopNavbar";

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar />
      <div className="flex-1 ml-[240px] min-w-0">
        <TopNavbar />
        <main className="p-6 animate-fade-in">{children}</main>
      </div>
    </div>
  );
}
