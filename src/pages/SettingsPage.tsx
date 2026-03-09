import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { User, Shield, Bell } from "lucide-react";
import { toast } from "sonner";

const SettingsPage = () => {
  const { user } = useAuth();
  const [name, setName] = useState(user?.user_metadata?.full_name || "");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSaveProfile = async () => {
    setSaving(true);
    const { error } = await supabase.auth.updateUser({
      data: { full_name: name },
    });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Profile updated successfully");
    }
    setSaving(false);
  };

  const handleChangePassword = async () => {
    if (!newPassword || newPassword.length < 6) {
      toast.error("Password must be at least 6 characters");
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password: newPassword });
    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Password updated successfully");
      setCurrentPassword("");
      setNewPassword("");
    }
    setSaving(false);
  };

  const initials = name ? name.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2) : user?.email?.charAt(0).toUpperCase() || "U";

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
            <h2 className="text-lg font-semibold">Profile</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
              <span className="text-xl font-bold text-primary-foreground">{initials}</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">{name || "User"}</p>
              <p className="text-sm text-muted-foreground">{user?.email}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="input-field" placeholder="Enter your name" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" value={user?.email || ""} className="input-field opacity-60" disabled />
              <p className="text-xs text-muted-foreground mt-1">Email cannot be changed</p>
            </div>
          </div>

          <button onClick={handleSaveProfile} disabled={saving} className="btn-primary disabled:opacity-50">
            {saving ? "Saving..." : "Save Profile"}
          </button>
        </div>

        {/* Security Section */}
        <div className="card-premium p-6 space-y-6">
          <div className="flex items-center gap-2 text-foreground">
            <Shield className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Security</h2>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">New Password</label>
              <input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Enter new password" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Confirm New Password</label>
              <input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Confirm new password" className="input-field" />
            </div>
          </div>

          <button onClick={handleChangePassword} disabled={saving || !newPassword} className="btn-primary disabled:opacity-50">
            Update Password
          </button>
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
              { label: "New feature announcements", defaultChecked: true },
            ].map((item) => (
              <label key={item.label} className="flex items-center justify-between py-2 cursor-pointer group">
                <span className="text-sm text-foreground group-hover:text-foreground/80">{item.label}</span>
                <input type="checkbox" defaultChecked={item.defaultChecked} className="w-4 h-4 accent-primary rounded" />
              </label>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
