import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/components/AuthProvider";
import { User, Shield, Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
const SettingsPage = () => {
  const { user } = useAuth();
  const initials = user?.email?.charAt(0).toUpperCase() || "U";

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account preferences.</p>
        </div>

        {/* Profile Section */}
        <div className="card-premium p-6 space-y-6">
          <div className="flex items-center gap-2 text-foreground">
            <User className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Account Info</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-xl font-bold text-white">{initials}</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">{user?.email}</p>
              <p className="text-sm text-muted-foreground">Administrator</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" value={user?.email || ""} className="input-field opacity-60" disabled />
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="card-premium p-6 space-y-4">
          <div className="flex items-center gap-2 text-foreground">
            <Bell className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Notifications</h2>
          </div>

          <div className="space-y-3">
            {[
              { label: "Email notifications for new leads", defaultChecked: true },
              { label: "Campaign status updates", defaultChecked: true },
              { label: "Weekly performance digest", defaultChecked: false },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between py-2 cursor-pointer group">
                <span className="text-sm text-muted-foreground group-hover:text-foreground">{item.label}</span>
                <input type="checkbox" defaultChecked={item.defaultChecked} className="w-4 h-4 accent-blue-500 rounded" />
              </label>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
