import { AppSidebar } from "./AppSidebar";
import { TopNavbar } from "./TopNavbar";
import { SidebarProvider, useSidebarContext } from "./SidebarContext";

function LayoutInner({ children }: { children: React.ReactNode }) {
  const { mode, isMobile } = useSidebarContext();

  const marginLeft = isMobile
    ? "ml-0"
    : mode === "collapsed"
    ? "ml-[68px]"
    : "ml-[240px]";

  return (
    <div className="min-h-screen bg-background flex">
      <AppSidebar />
      <div className={`flex-1 min-w-0 transition-all duration-300 ${marginLeft}`}>
        <TopNavbar />
        <main className="p-4 md:p-6 animate-fade-in">{children}</main>
      </div>
    </div>
  );
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <LayoutInner>{children}</LayoutInner>
    </SidebarProvider>
  );
}
