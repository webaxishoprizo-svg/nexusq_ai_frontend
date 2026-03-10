import { DashboardLayout } from "@/components/DashboardLayout";
import { StatCard } from "@/components/StatCard";
import { useAuth } from "@/components/AuthProvider";
import { Users, Bookmark, MessageSquare, TrendingUp, ArrowUpRight, Loader2 } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { analyticsApi } from "@/api";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar,
} from "recharts";

const chartTooltipStyle = {
  backgroundColor: "hsl(0, 0%, 100%)",
  border: "1px solid hsl(220, 13%, 91%)",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
};

const Dashboard = () => {
  const { user } = useAuth();
  const displayName = user?.email?.split("@")[0] || "there";

  const { data, isLoading, error } = useQuery({
    queryKey: ['analytics-dashboard'],
    queryFn: analyticsApi.getDashboardData,
  });

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center min-h-[400px]">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
        </div>
      </DashboardLayout>
    );
  }

  if (error) {
    return (
      <DashboardLayout>
        <div className="flex flex-col items-center justify-center min-h-[400px] text-center">
          <p className="text-destructive mb-2">Failed to load dashboard data.</p>
          <button
            onClick={() => window.location.reload()}
            className="text-primary hover:underline text-sm"
          >
            Try Again
          </button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome back, {displayName}</h1>
          <p className="text-muted-foreground mt-1">Here's what's happening with your leads today.</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Leads"
            value={data?.total_leads?.toLocaleString() || "0"}
            change="+5% from yesterday"
            changeType="positive"
            icon={Users}
          />
          <StatCard
            title="Messages Generated"
            value={data?.messages_generated?.toLocaleString() || "0"}
            change="+12% from last week"
            changeType="positive"
            icon={MessageSquare}
          />
          <StatCard
            title="Conversion Rate"
            value={`${data?.conversion_rate || 0}%`}
            change="Target 15%"
            changeType="neutral"
            icon={TrendingUp}
          />
          <StatCard
            title="Saved Leads"
            value="View All"
            change="Manage your list"
            changeType="neutral"
            icon={Bookmark}
          />
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 gap-6">
          <div className="card-premium p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Engagement Trends</h3>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data?.trends || []}>
                  <defs>
                    <linearGradient id="leadGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                  <XAxis dataKey="name" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                  <Tooltip contentStyle={chartTooltipStyle} />
                  <Area type="monotone" dataKey="leads" stroke="hsl(217, 91%, 60%)" fill="url(#leadGradient)" strokeWidth={2} />
                  <Area type="monotone" dataKey="messages" stroke="hsl(142, 70%, 45%)" fill="transparent" strokeWidth={2} />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        <div className="card-premium p-6">
          <h3 className="text-lg font-semibold text-foreground mb-4">Daily Performance</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data?.trends || []}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="name" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="messages" fill="hsl(217, 91%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
