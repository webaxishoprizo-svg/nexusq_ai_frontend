import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { Users, Bookmark, Megaphone, MessageSquare, TrendingUp } from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
} from "recharts";

const monthlyLeads = [
  { month: "Jan", leads: 1200 },
  { month: "Feb", leads: 1800 },
  { month: "Mar", leads: 2400 },
  { month: "Apr", leads: 2100 },
  { month: "May", leads: 3200 },
  { month: "Jun", leads: 3800 },
  { month: "Jul", leads: 4200 },
];

const conversionData = [
  { month: "Jan", rate: 12 },
  { month: "Feb", rate: 15 },
  { month: "Mar", rate: 18 },
  { month: "Apr", rate: 14 },
  { month: "May", rate: 22 },
  { month: "Jun", rate: 28 },
  { month: "Jul", rate: 32 },
];

const Dashboard = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Welcome back. Here's your overview.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <StatCard title="Total Leads" value="24,521" change="+12% from last month" changeType="positive" icon={Users} />
          <StatCard title="Saved Leads" value="1,284" change="+8% from last month" changeType="positive" icon={Bookmark} />
          <StatCard title="Active Campaigns" value="12" change="3 new this week" changeType="neutral" icon={Megaphone} />
          <StatCard title="Messages Generated" value="3,847" change="+23% from last month" changeType="positive" icon={MessageSquare} />
          <StatCard title="Conversions" value="342" change="+18% from last month" changeType="positive" icon={TrendingUp} />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-premium p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Leads Discovered Monthly</h3>
            <ResponsiveContainer width="100%" height={280}>
              <AreaChart data={monthlyLeads}>
                <defs>
                  <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 13%, 91%)",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                />
                <Area type="monotone" dataKey="leads" stroke="hsl(217, 91%, 60%)" fill="url(#leadGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card-premium p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Campaign Conversion Rate (%)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={conversionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(0, 0%, 100%)",
                    border: "1px solid hsl(220, 13%, 91%)",
                    borderRadius: "8px",
                    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  }}
                />
                <Bar dataKey="rate" fill="hsl(217, 91%, 60%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
