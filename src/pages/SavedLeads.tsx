import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Megaphone, MessageSquare, Trash2, Search, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { leadsApi, campaignsApi } from "@/api";

const SavedLeads = () => {
  const queryClient = useQueryClient();
  const [search, setSearch] = useState("");
  const [addingToCampaign, setAddingToCampaign] = useState<number | null>(null);

  const { data: leads, isLoading } = useQuery({
    queryKey: ['saved-leads'],
    queryFn: leadsApi.getSavedLeads,
  });

  const { data: campaigns } = useQuery({
    queryKey: ['campaigns'],
    queryFn: campaignsApi.getCampaigns,
  });

  const addToCampaignMutation = useMutation({
    mutationFn: ({ campaignId, leadId }: { campaignId: number, leadId: number }) =>
      campaignsApi.addLeadToCampaign(campaignId, leadId),
    onSuccess: () => {
      toast.success("Lead added to campaign!");
      setAddingToCampaign(null);
      queryClient.invalidateQueries({ queryKey: ['saved-leads'] });
    },
    onError: (err: any) => {
      toast.error(err.response?.data?.detail || "Failed to add lead.");
    }
  });

  const filtered = leads?.filter((l: any) =>
    !search || l.lead.username.toLowerCase().includes(search.toLowerCase())
  ) || [];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Saved Leads</h1>
            <p className="text-muted-foreground mt-1">Manage your saved leads and add them to campaigns.</p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input type="text" placeholder="Search saved leads..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" />
          </div>
        </div>

        <div className="card-premium overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto text-primary" />
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center">
              <Megaphone className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No leads found</h3>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Username</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Followers</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Score</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((item: any) => (
                    <tr key={item.id} className="border-b border-border table-row-hover">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{item.lead.username}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{item.lead.followers?.toLocaleString()}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium">{item.lead.lead_score}</span>
                          <div className="w-16 h-1 bg-muted rounded-full">
                            <div className="h-full bg-primary" style={{ width: `${item.lead.lead_score}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => setAddingToCampaign(item.lead.id)}
                            className="p-2 hover:bg-muted rounded-lg text-primary"
                            title="Add to Campaign"
                          >
                            <Megaphone className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        {/* Add to Campaign Modal */}
        {addingToCampaign && (
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[80] flex items-center justify-center p-4">
            <div className="bg-card border border-border p-6 rounded-xl w-full max-w-sm">
              <h3 className="text-lg font-bold mb-4">Select Campaign</h3>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {campaigns?.map((c: any) => (
                  <button
                    key={c.id}
                    onClick={() => addToCampaignMutation.mutate({ campaignId: c.id, leadId: addingToCampaign })}
                    className="w-full text-left p-3 rounded-lg hover:bg-muted transition-colors border border-transparent hover:border-primary/20"
                  >
                    {c.name}
                  </button>
                ))}
              </div>
              <button onClick={() => setAddingToCampaign(null)} className="btn-secondary w-full mt-4">Cancel</button>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default SavedLeads;
