import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard, Search, Bookmark, Megaphone, MessageSquare,
  BarChart3, CreditCard, Settings, ChevronLeft, ChevronRight, Zap, X, LogOut,
} from "lucide-react";
import { useSidebarContext } from "./SidebarContext";
import { useAuth } from "./AuthProvider";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { label: "Lead Search", icon: Search, path: "/leads" },
  { label: "Saved Leads", icon: Bookmark, path: "/saved-leads" },
  { label: "Campaigns", icon: Megaphone, path: "/campaigns" },
  { label: "Messages", icon: MessageSquare, path: "/messages" },
  { label: "Analytics", icon: BarChart3, path: "/analytics" },
  { label: "Billing", icon: CreditCard, path: "/billing" },
  { label: "Settings", icon: Settings, path: "/settings" },
];

function SidebarContent({ collapsed, onNavigate }: { collapsed: boolean; onNavigate?: () => void }) {
  const location = useLocation();
  const navigate = useNavigate();
  const { signOut, user } = useAuth();

  const handleSignOut = async () => {
    await signOut();
    navigate("/login");
    onNavigate?.();
  };

  return (
    <>
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-4 h-16 border-b border-sidebar-border flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-sidebar-accent flex items-center justify-center flex-shrink-0">
          <Zap className="w-4 h-4 text-sidebar-accent-foreground" />
        </div>
        {!collapsed && (
          <span className="text-sidebar-foreground font-bold text-lg tracking-tight whitespace-nowrap">
            AI Lead Engine
          </span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              onClick={onNavigate}
              className={`sidebar-item ${
                isActive ? "sidebar-item-active" : "sidebar-item-inactive"
              } ${collapsed ? "justify-center px-0" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!collapsed && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      {/* User & Logout */}
      <div className="p-3 border-t border-sidebar-border flex-shrink-0 space-y-1">
        {!collapsed && user && (
          <div className="px-3 py-2 text-xs text-sidebar-foreground/50 truncate">
            {user.email}
          </div>
        )}
        <button
          onClick={handleSignOut}
          className={`sidebar-item sidebar-item-inactive w-full ${collapsed ? "justify-center px-0" : ""}`}
          title={collapsed ? "Sign out" : undefined}
        >
          <LogOut className="w-5 h-5 flex-shrink-0" />
          {!collapsed && <span>Sign Out</span>}
        </button>
      </div>
    </>
  );
}

export function AppSidebar() {
  const { mode, mobileOpen, setMobileOpen, toggleCollapse, isMobile } = useSidebarContext();

  const collapsed = mode === "collapsed";
  const sidebarWidth = mode === "collapsed" ? "w-[68px]" : "w-[240px]";

  return (
    <>
      {/* Desktop / Tablet sidebar */}
      {!isMobile && (
        <aside
          className={`fixed left-0 top-0 h-screen bg-sidebar flex flex-col transition-all duration-300 z-50 ${sidebarWidth}`}
        >
          <SidebarContent collapsed={collapsed} />

          {/* Collapse Toggle */}
          <div className="p-3 border-t border-sidebar-border flex-shrink-0">
            <button
              onClick={toggleCollapse}
              className="sidebar-item sidebar-item-inactive w-full justify-center"
            >
              {collapsed ? (
                <ChevronRight className="w-5 h-5" />
              ) : (
                <>
                  <ChevronLeft className="w-5 h-5" />
                  <span>Collapse</span>
                </>
              )}
            </button>
          </div>
        </aside>
      )}

      {/* Mobile drawer overlay */}
      {isMobile && mobileOpen && (
        <div
          className="fixed inset-0 z-50 flex animate-fade-in"
          onClick={() => setMobileOpen(false)}
        >
          <div className="absolute inset-0 bg-foreground/30 backdrop-blur-sm" />
          <aside
            className="relative w-[260px] h-full bg-sidebar flex flex-col shadow-2xl animate-slide-in"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-4 right-3 p-1.5 rounded-lg text-sidebar-foreground/60 hover:text-sidebar-foreground hover:bg-sidebar-muted transition-colors z-10"
            >
              <X className="w-5 h-5" />
            </button>
            <SidebarContent collapsed={false} onNavigate={() => setMobileOpen(false)} />
          </aside>
        </div>
      )}
    </>
  );
}
