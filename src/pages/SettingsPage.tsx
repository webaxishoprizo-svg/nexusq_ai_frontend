import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { useAuth } from "@/components/AuthProvider";
import { User, Shield, Bell, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { usersApi } from "@/api";

const SettingsPage = () => {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [name, setName] = useState(""); // Initialize with query data if possible
  const [saving, setSaving] = useState(false);

  // Profile Update Mutation
  const updateMutation = useMutation({
    mutationFn: (data: any) => usersApi.updateProfile(data),
    onSuccess: () => {
      toast.success("Profile updated successfully");
      queryClient.invalidateQueries({ queryKey: ['user-me'] });
    },
    onError: () => toast.error("Failed to update profile")
  });

  const handleSaveProfile = async () => {
    updateMutation.mutate({ full_name: name });
  };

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
            <h2 className="text-lg font-semibold">Profile</h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center">
              <span className="text-xl font-bold text-white">{initials}</span>
            </div>
            <div>
              <p className="font-semibold text-foreground">{user?.email}</p>
              <p className="text-sm text-muted-foreground">Standard User</p>
            </div>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field"
                placeholder="Enter your name"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" value={user?.email || ""} className="input-field opacity-60" disabled />
              <p className="text-xs text-muted-foreground mt-1 text-blue-500">Email is linked to your account and cannot be changed here.</p>
            </div>
          </div>

          <button
            onClick={handleSaveProfile}
            disabled={updateMutation.isPending}
            className="w-full sm:w-auto bg-blue-600 hover:bg-blue-500 text-white px-6 py-2 rounded-lg font-semibold transition-all disabled:opacity-50"
          >
            {updateMutation.isPending ? "Saving..." : "Save Profile"}
          </button>
        </div>

        {/* Security Section Placeholder */}
        <div className="card-premium p-6 space-y-6">
          <div className="flex items-center gap-2 text-foreground">
            <Shield className="w-5 h-5" />
            <h2 className="text-lg font-semibold">Security</h2>
          </div>
          <p className="text-sm text-muted-foreground">To change your password, please contact support or use the reset password flow from the login page.</p>
        </div>

        {/* Notifications Section */}
        <div className="card-premium p-6 space-y-4 text-white">
          <div className="flex items-center gap-2 text-white">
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
                <span className="text-sm text-white/70 group-hover:text-white">{item.label}</span>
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
