import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Plus, Eye, X, Megaphone } from "lucide-react";
import { toast } from "sonner";

const initialCampaigns = [
  { id: 1, name: "Spring Fashion Outreach", totalLeads: 45, messagesGenerated: 38, replies: 12, conversions: 5 },
  { id: 2, name: "Beauty Brand Launch", totalLeads: 78, messagesGenerated: 72, replies: 28, conversions: 14 },
  { id: 3, name: "Tech Product Review", totalLeads: 32, messagesGenerated: 30, replies: 8, conversions: 3 },
  { id: 4, name: "Food Influencer Q2", totalLeads: 56, messagesGenerated: 50, replies: 18, conversions: 9 },
];

const campaignLeads = [
  { username: "@stylebyanna", followers: "125K", status: "Converted", message: "Hi Anna! Love your style content and think you'd be perfect for our new spring collection. Would you be open to a collaboration?" },
  { username: "@fashionista_m", followers: "98K", status: "Replied", message: "Hey! We'd love to collaborate with you on an upcoming fashion campaign. Your aesthetic is exactly what we're looking for." },
  { username: "@trendsetterz", followers: "210K", status: "Contacted", message: "Hi there! Your audience aligns perfectly with our brand. Let's discuss a potential partnership opportunity." },
  { username: "@chic_vibes", followers: "67K", status: "New", message: "Hello! We have an exciting opportunity we'd love to discuss with you. Your content has caught our attention." },
  { username: "@luxelooks", followers: "180K", status: "Interested", message: "Hi! We noticed your amazing reach and engagement. We'd love to explore a collaboration for our upcoming launch." },
];

const statusColors: Record<string, string> = {
  New: "bg-muted text-muted-foreground",
  Contacted: "bg-primary/10 text-primary",
  Replied: "bg-warning/10 text-warning",
  Interested: "bg-success/10 text-success",
  Converted: "bg-success/20 text-success",
};

const Campaigns = () => {
  const [campaigns, setCampaigns] = useState(initialCampaigns);
  const [selectedCampaign, setSelectedCampaign] = useState<typeof initialCampaigns[0] | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState("");

  const createCampaign = () => {
    if (!newCampaignName.trim()) return;
    const newCampaign = {
      id: Date.now(),
      name: newCampaignName,
      totalLeads: 0,
      messagesGenerated: 0,
      replies: 0,
      conversions: 0,
    };
    setCampaigns((prev) => [...prev, newCampaign]);
    setNewCampaignName("");
    setShowCreateModal(false);
    toast.success(`Campaign "${newCampaignName}" created`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Campaigns</h1>
            <p className="text-muted-foreground mt-1">Manage your outreach campaigns.</p>
          </div>
          <button onClick={() => setShowCreateModal(true)} className="btn-primary flex items-center gap-2">
            <Plus className="w-4 h-4" /> Create Campaign
          </button>
        </div>

        <div className="card-premium overflow-hidden">
          {campaigns.length === 0 ? (
            <div className="p-12 text-center">
              <Megaphone className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No campaigns yet</h3>
              <p className="text-muted-foreground mt-1">Create your first campaign to start outreach.</p>
              <button onClick={() => setShowCreateModal(true)} className="btn-primary mt-4">Create Campaign</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Campaign Name</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Total Leads</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Messages</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Replies</th>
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
                      <td className="px-6 py-4 text-sm text-muted-foreground hidden md:table-cell">{c.replies}</td>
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
          )}
        </div>

        {/* Create Campaign Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={() => setShowCreateModal(false)}>
            <div className="bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-md animate-scale-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-foreground">Create Campaign</h2>
                <button onClick={() => setShowCreateModal(false)} className="p-1 rounded-lg hover:bg-muted transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium text-foreground mb-1.5 block">Campaign Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Summer Product Launch"
                    value={newCampaignName}
                    onChange={(e) => setNewCampaignName(e.target.value)}
                    className="input-field"
                    onKeyDown={(e) => e.key === "Enter" && createCampaign()}
                    autoFocus
                  />
                </div>
                <p className="text-xs text-muted-foreground">You can add leads to this campaign from the Saved Leads page.</p>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setShowCreateModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button onClick={createCampaign} disabled={!newCampaignName.trim()} className="btn-primary flex-1 disabled:opacity-50">Create</button>
              </div>
            </div>
          </div>
        )}

        {/* Campaign Detail Modal */}
        {selectedCampaign && (
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedCampaign(null)}>
            <div className="bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-3xl max-h-[80vh] overflow-y-auto animate-scale-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-bold text-foreground">{selectedCampaign.name}</h2>
                  <p className="text-sm text-muted-foreground mt-0.5">{selectedCampaign.totalLeads} leads · {selectedCampaign.conversions} conversions</p>
                </div>
                <button onClick={() => setSelectedCampaign(null)} className="p-1 rounded-lg hover:bg-muted transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div className="overflow-x-auto">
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
                        <td className="px-4 py-3 text-sm text-muted-foreground max-w-[300px]">
                          <p className="line-clamp-2">{lead.message}</p>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Campaigns;
