import { DashboardLayout } from "@/components/DashboardLayout";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  BarChart, Bar, LineChart, Line,
} from "recharts";

const leadsOverTime = [
  { month: "Jan", leads: 1200 }, { month: "Feb", leads: 1800 }, { month: "Mar", leads: 2400 },
  { month: "Apr", leads: 2100 }, { month: "May", leads: 3200 }, { month: "Jun", leads: 3800 },
  { month: "Jul", leads: 4200 }, { month: "Aug", leads: 4800 },
];

const messageUsage = [
  { month: "Jan", generated: 320 }, { month: "Feb", generated: 480 }, { month: "Mar", generated: 620 },
  { month: "Apr", generated: 540 }, { month: "May", generated: 890 }, { month: "Jun", generated: 1100 },
  { month: "Jul", generated: 1350 }, { month: "Aug", generated: 1500 },
];

const conversionRate = [
  { month: "Jan", rate: 12 }, { month: "Feb", rate: 15 }, { month: "Mar", rate: 18 },
  { month: "Apr", rate: 14 }, { month: "May", rate: 22 }, { month: "Jun", rate: 28 },
  { month: "Jul", rate: 32 }, { month: "Aug", rate: 35 },
];

const chartTooltipStyle = {
  backgroundColor: "hsl(0, 0%, 100%)",
  border: "1px solid hsl(220, 13%, 91%)",
  borderRadius: "8px",
  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
};

const Analytics = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Analytics</h1>
          <p className="text-muted-foreground mt-1">Track your performance metrics.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="card-premium p-6 lg:col-span-2">
            <h3 className="text-lg font-semibold text-foreground mb-4">Leads Discovered Over Time</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={leadsOverTime}>
                <defs>
                  <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(217, 91%, 60%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Area type="monotone" dataKey="leads" stroke="hsl(217, 91%, 60%)" fill="url(#areaGrad)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="card-premium p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Message Generation Usage</h3>
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={messageUsage}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Bar dataKey="generated" fill="hsl(217, 91%, 60%)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="card-premium p-6">
            <h3 className="text-lg font-semibold text-foreground mb-4">Campaign Conversion Rate (%)</h3>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={conversionRate}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <YAxis stroke="hsl(215, 16%, 47%)" fontSize={12} />
                <Tooltip contentStyle={chartTooltipStyle} />
                <Line type="monotone" dataKey="rate" stroke="hsl(142, 71%, 45%)" strokeWidth={2} dot={{ fill: "hsl(142, 71%, 45%)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Analytics;
