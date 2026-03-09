import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Plus, Eye, X } from "lucide-react";

const campaigns = [
  { id: 1, name: "Spring Fashion Outreach", totalLeads: 45, messagesGenerated: 38, replies: 12, conversions: 5 },
  { id: 2, name: "Beauty Brand Launch", totalLeads: 78, messagesGenerated: 72, replies: 28, conversions: 14 },
  { id: 3, name: "Tech Product Review", totalLeads: 32, messagesGenerated: 30, replies: 8, conversions: 3 },
  { id: 4, name: "Food Influencer Q2", totalLeads: 56, messagesGenerated: 50, replies: 18, conversions: 9 },
];

const campaignLeads = [
  { username: "@stylebyanna", followers: "125K", status: "Converted", message: "Hi Anna! Love your style content..." },
  { username: "@fashionista_m", followers: "98K", status: "Replied", message: "Hey! We'd love to collaborate..." },
  { username: "@trendsetterz", followers: "210K", status: "Contacted", message: "Hi there! Your audience aligns..." },
  { username: "@chic_vibes", followers: "67K", status: "New", message: "Hello! We have an exciting opportunity..." },
  { username: "@luxelooks", followers: "180K", status: "Interested", message: "Hi! We noticed your amazing reach..." },
];

const statusColors: Record<string, string> = {
  New: "bg-muted text-muted-foreground",
  Contacted: "bg-primary/10 text-primary",
  Replied: "bg-warning/10 text-warning",
  Interested: "bg-success/10 text-success",
  Converted: "bg-success/20 text-success",
};

const Campaigns = () => {
  const [selectedCampaign, setSelectedCampaign] = useState<typeof campaigns[0] | null>(null);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Campaigns</h1>
            <p className="text-muted-foreground mt-1">Manage your outreach campaigns.</p>
          </div>
          <button className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Campaign
          </button>
        </div>

        <div className="card-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Campaign Name</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Leads</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Messages</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Replies</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Conversions</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {campaigns.map((c) => (
                  <tr key={c.id} className="border-b border-border table-row-hover">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{c.name}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{c.totalLeads}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{c.messagesGenerated}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{c.replies}</td>
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{c.conversions}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => setSelectedCampaign(c)} className="p-2 rounded-lg hover:bg-muted transition-colors">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Campaign Detail Modal */}
        {selectedCampaign && (
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[60] flex items-center justify-center animate-fade-in" onClick={() => setSelectedCampaign(null)}>
            <div className="bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-3xl max-h-[80vh] overflow-y-auto animate-scale-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-foreground">{selectedCampaign.name}</h2>
                <button onClick={() => setSelectedCampaign(null)} className="p-1 rounded-lg hover:bg-muted transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Username</th>
                    <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Followers</th>
                    <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Status</th>
                    <th className="text-left px-4 py-2 text-xs font-semibold text-muted-foreground uppercase">Generated Message</th>
                  </tr>
                </thead>
                <tbody>
                  {campaignLeads.map((lead) => (
                    <tr key={lead.username} className="border-b border-border table-row-hover">
                      <td className="px-4 py-3 text-sm font-medium text-foreground">{lead.username}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground">{lead.followers}</td>
                      <td className="px-4 py-3"><span className={`badge-status ${statusColors[lead.status]}`}>{lead.status}</span></td>
                      <td className="px-4 py-3 text-sm text-muted-foreground max-w-[250px] truncate">{lead.message}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Campaigns;
