import { createContext, useContext, useState, useEffect, useCallback } from "react";

type SidebarMode = "expanded" | "collapsed" | "hidden";

interface SidebarContextType {
  mode: SidebarMode;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
  toggleCollapse: () => void;
  isMobile: boolean;
  isTablet: boolean;
}

const SidebarContext = createContext<SidebarContextType | null>(null);

export function useSidebarContext() {
  const ctx = useContext(SidebarContext);
  if (!ctx) throw new Error("useSidebarContext must be used within SidebarProvider");
  return ctx;
}

export function SidebarProvider({ children }: { children: React.ReactNode }) {
  const [width, setWidth] = useState(window.innerWidth);
  const [manualCollapse, setManualCollapse] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const mode: SidebarMode = isMobile
    ? "hidden"
    : isTablet
    ? "collapsed"
    : manualCollapse
    ? "collapsed"
    : "expanded";

  const toggleCollapse = useCallback(() => {
    if (!isMobile) setManualCollapse((p) => !p);
  }, [isMobile]);

  // Close mobile drawer on route change or resize to desktop
  useEffect(() => {
    if (!isMobile) setMobileOpen(false);
  }, [isMobile]);

  return (
    <SidebarContext.Provider value={{ mode, mobileOpen, setMobileOpen, toggleCollapse, isMobile, isTablet }}>
      {children}
    </SidebarContext.Provider>
  );
}
