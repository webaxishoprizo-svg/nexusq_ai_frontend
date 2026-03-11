import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Plus, Eye, X, Megaphone, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { campaignsApi } from "@/api";

const statusColors: Record<string, string> = {
  New: "bg-muted text-muted-foreground",
  Contacted: "bg-primary/10 text-primary",
  Replied: "bg-warning/10 text-warning",
  Interested: "bg-blue-500/10 text-blue-500",
  Client: "bg-success/20 text-success",
};

const Campaigns = () => {
  const queryClient = useQueryClient();
  const [selectedCampaignId, setSelectedCampaignId] = useState<number | null>(null);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newCampaignName, setNewCampaignName] = useState("");

  const { data: campaigns, isLoading } = useQuery({
    queryKey: ['campaigns'],
    queryFn: campaignsApi.getCampaigns,
  });

  const { data: campaignLeads, isLoading: loadingLeads } = useQuery({
    queryKey: ['campaign-leads', selectedCampaignId],
    queryFn: () => selectedCampaignId ? campaignsApi.getCampaignLeads(selectedCampaignId) : null,
    enabled: !!selectedCampaignId,
  });

  const createMutation = useMutation({
    mutationFn: (name: string) => campaignsApi.createCampaign({ name }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaigns'] });
      setNewCampaignName("");
      setShowCreateModal(false);
      toast.success("Campaign created!");
    },
    onError: (err: any) => toast.error("Failed to create campaign")
  });

  const updateStatusMutation = useMutation({
    mutationFn: ({ campaignId, leadId, status }: any) =>
      campaignsApi.updateLeadStatus(campaignId, leadId, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['campaign-leads'] });
      toast.success("Status updated!");
    }
  });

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
          {isLoading ? (
            <div className="p-12 text-center text-muted-foreground"><Loader2 className="animate-spin mx-auto mb-2" /> Loading campaigns...</div>
          ) : campaigns?.length === 0 ? (
            <div className="p-12 text-center">
              <Megaphone className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No campaigns yet</h3>
              <button onClick={() => setShowCreateModal(true)} className="btn-primary mt-4">Create Campaign</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Name</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {campaigns?.map((c: any) => (
                    <tr key={c.id} className="border-b border-border table-row-hover">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{c.name}</td>
                      <td className="px-6 py-4 text-right">
                        <button onClick={() => setSelectedCampaignId(c.id)} className="p-2 rounded-lg hover:bg-muted">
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
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
            <div className="bg-card rounded-xl border border-border p-6 w-full max-w-md">
              <h2 className="text-xl font-bold mb-5">Create Campaign</h2>
              <input
                type="text"
                placeholder="Campaign Name"
                value={newCampaignName}
                onChange={(e) => setNewCampaignName(e.target.value)}
                className="input-field mb-6"
              />
              <div className="flex gap-3">
                <button onClick={() => setShowCreateModal(false)} className="btn-secondary flex-1">Cancel</button>
                <button
                  onClick={() => createMutation.mutate(newCampaignName)}
                  disabled={!newCampaignName.trim() || createMutation.isPending}
                  className="btn-primary flex-1"
                >
                  Create
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Campaign Detail Modal */}
        {selectedCampaignId && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4" onClick={() => setSelectedCampaignId(null)}>
            <div className="bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-4xl max-h-[80vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
              <div className="flex justify-between mb-6">
                <h2 className="text-xl font-bold">Campaign Details</h2>
                <button onClick={() => setSelectedCampaignId(null)}><X /></button>
              </div>
              {loadingLeads ? <Loader2 className="animate-spin mx-auto" /> : (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-2 text-xs font-semibold text-muted-foreground uppercase">User</th>
                        <th className="text-left py-2 text-xs font-semibold text-muted-foreground uppercase">Status</th>
                        <th className="text-right py-2 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {campaignLeads?.map((cl: any) => (
                        <tr key={cl.id} className="border-b border-border">
                          <td className="py-3 text-sm">{cl.lead.username}</td>
                          <td className="py-3">
                            <select
                              value={cl.status}
                              onChange={(e) => updateStatusMutation.mutate({ campaignId: selectedCampaignId, leadId: cl.lead_id, status: e.target.value })}
                              className={`bg-transparent border-none text-xs font-semibold focus:ring-0 cursor-pointer rounded-full px-2 py-1 ${statusColors[cl.status] || "bg-muted"}`}
                            >
                              {Object.keys(statusColors).map(s => <option key={s} value={s} className="bg-background text-foreground">{s}</option>)}
                            </select>
                          </td>
                          <td className="py-3 text-right">
                            {/* Actions like remove lead from campaign etc */}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {campaignLeads?.length === 0 && <p className="text-center py-8 text-muted-foreground">No leads in this campaign yet.</p>}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Campaigns;
