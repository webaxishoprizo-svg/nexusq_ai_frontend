import { DashboardLayout } from "@/components/DashboardLayout";
import { Megaphone, MessageSquare } from "lucide-react";

const savedLeads = [
  { id: 1, username: "@stylebyanna", followers: "125K", category: "fashion", score: 92, campaignStatus: "In Campaign" },
  { id: 2, username: "@beautywithsara", followers: "340K", category: "beauty", score: 88, campaignStatus: "Not Added" },
  { id: 3, username: "@techreviewhub", followers: "89K", category: "electronics", score: 76, campaignStatus: "In Campaign" },
  { id: 4, username: "@foodiejake", followers: "210K", category: "food", score: 85, campaignStatus: "Not Added" },
  { id: 5, username: "@glowupskin", followers: "420K", category: "beauty", score: 94, campaignStatus: "In Campaign" },
];

const SavedLeads = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Saved Leads</h1>
          <p className="text-muted-foreground mt-1">Manage your saved leads and add them to campaigns.</p>
        </div>

        <div className="card-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Username</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Followers</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Lead Score</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Campaign Status</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {savedLeads.map((lead) => (
                  <tr key={lead.id} className="border-b border-border table-row-hover">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{lead.username}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{lead.followers}</td>
                    <td className="px-6 py-4"><span className="badge-status bg-primary/10 text-primary">{lead.category}</span></td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-10 h-1.5 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-primary rounded-full" style={{ width: `${lead.score}%` }} />
                        </div>
                        <span className="text-sm font-medium text-foreground">{lead.score}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`badge-status ${lead.campaignStatus === "In Campaign" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>
                        {lead.campaignStatus}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="Add to Campaign">
                          <Megaphone className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="Generate Message">
                          <MessageSquare className="w-4 h-4 text-muted-foreground" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SavedLeads;
