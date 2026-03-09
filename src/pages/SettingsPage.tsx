import { DashboardLayout } from "@/components/DashboardLayout";
import { User } from "lucide-react";

const SettingsPage = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your account preferences.</p>
        </div>

        <div className="card-premium p-6 space-y-6">
          {/* Avatar */}
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center">
              <User className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <p className="font-semibold text-foreground">John Doe</p>
              <p className="text-sm text-muted-foreground">john@example.com</p>
            </div>
          </div>

          {/* Form */}
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Full Name</label>
              <input type="text" defaultValue="John Doe" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Email</label>
              <input type="email" defaultValue="john@example.com" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Current Password</label>
              <input type="password" placeholder="Enter current password" className="input-field" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">New Password</label>
              <input type="password" placeholder="Enter new password" className="input-field" />
            </div>
          </div>

          <button className="btn-primary">Save Changes</button>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
