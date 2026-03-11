import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Search, Bookmark, Eye, MessageSquare, X, CheckCircle2, Loader2, Zap } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { leadsApi, messagesApi } from "@/api";

const categories = ["fashion", "beauty", "jewelry", "electronics", "home products", "handmade items"];

const LeadSearch = () => {
  const queryClient = useQueryClient();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [scoreMin, setScoreMin] = useState(0);
  const [hasWebsite, setHasWebsite] = useState<boolean | null>(null);
  const [minFollowers, setMinFollowers] = useState<number | null>(null);
  const [maxFollowers, setMaxFollowers] = useState<number | null>(null);
  const [minEngagement, setMinEngagement] = useState<number | null>(null);
  const [websiteType, setWebsiteType] = useState<string | null>(null);
  const [minProbability, setMinProbability] = useState<number | null>(null);
  const [selectedLead, setSelectedLead] = useState<any | null>(null);
  const [page, setPage] = useState(1);

  // Lead Search Query
  const { data, isLoading, refetch } = useQuery({
    queryKey: ['leads', page, searchQuery, selectedCategory, scoreMin, hasWebsite, minFollowers, maxFollowers, minEngagement, websiteType, minProbability],
    queryFn: () => leadsApi.searchLeads({
      page,
      limit: 10,
      keyword: searchQuery,
      category: selectedCategory.join(','),
      minimum_lead_score: scoreMin,
      has_website: hasWebsite,
      min_followers: minFollowers,
      max_followers: maxFollowers,
      minimum_engagement: minEngagement,
      website_type: websiteType,
      minimum_probability: minProbability
    }),
  });

  // Save Lead Mutation
  const saveMutation = useMutation({
    mutationFn: (id: number) => leadsApi.saveLead(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['leads'] });
      toast.success("Lead saved successfully!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to save lead.");
    }
  });

  // Message Generation Mutation
  const [isGenerating, setIsGenerating] = useState<number | null>(null);
  const [generatedMessages, setGeneratedMessages] = useState<string[] | null>(null);

  const generateMutation = useMutation({
    mutationFn: (id: number) => messagesApi.generateMessages(id),
    onMutate: (id) => setIsGenerating(id),
    onSuccess: (data) => {
      setGeneratedMessages(data.messages);
      toast.success("Messages generated!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to generate messages.");
    },
    onSettled: () => setIsGenerating(null)
  });

  const [isGeneratingPersonalized, setIsGeneratingPersonalized] = useState<number | null>(null);
  const generatePersonalizedMutation = useMutation({
    mutationFn: (id: number) => messagesApi.generatePersonalizedMessages(id),
    onMutate: (id) => setIsGeneratingPersonalized(id),
    onSuccess: (data) => {
      setGeneratedMessages(data.variations);
      toast.success("Personalized outreach generated!");
    },
    onError: (error: any) => {
      toast.error(error.response?.data?.detail || "Failed to generate personalized messages.");
    },
    onSettled: () => setIsGeneratingPersonalized(null)
  });

  const toggleCategory = (cat: string) => {
    setSelectedCategory((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory([]);
    setScoreMin(0);
    setHasWebsite(null);
    setMinFollowers(null);
    setMaxFollowers(null);
    setMinEngagement(null);
    setWebsiteType(null);
    setMinProbability(null);
  };

  const leads = data?.items || [];
  const totalLeads = data?.total || 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Lead Search</h1>
            <p className="text-muted-foreground mt-1">Discover and qualify potential leads.</p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                leadsApi.triggerDiscovery();
                toast.info("Discovery process started in background.");
              }}
              className="btn-secondary text-xs flex items-center gap-2"
            >
              <Zap className="w-3 h-3" /> Trigger Discovery
            </button>
            <div className="text-sm text-muted-foreground">
              {totalLeads} lead{totalLeads !== 1 ? "s" : ""} found
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="card-premium p-6 space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search leads..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-field pl-10" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Followers Range</label>
              <div className="flex items-center gap-2">
                <input type="number" placeholder="Min" value={minFollowers || ''} onChange={(e) => setMinFollowers(e.target.value ? Number(e.target.value) : null)} className="input-field py-1.5 text-xs" />
                <span className="text-muted-foreground">-</span>
                <input type="number" placeholder="Max" value={maxFollowers || ''} onChange={(e) => setMaxFollowers(e.target.value ? Number(e.target.value) : null)} className="input-field py-1.5 text-xs" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Min Engagement (%)</label>
              <input type="number" step="0.1" placeholder="3.0" value={minEngagement || ''} onChange={(e) => setMinEngagement(e.target.value ? Number(e.target.value) : null)} className="input-field py-1.5 text-xs" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Website Type</label>
              <select 
                value={websiteType || "all"} 
                onChange={(e) => setWebsiteType(e.target.value === "all" ? null : e.target.value)}
                className="input-field py-1.5 text-xs"
              >
                <option value="all">Any Type</option>
                <option value="none">None</option>
                <option value="whatsapp_only">WhatsApp Only</option>
                <option value="linktree">Bio Links (Linktree etc)</option>
                <option value="shopify">Shopify</option>
                <option value="custom_site">Custom Site</option>
              </select>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-border">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Min Conversion Prob: {minProbability || 0}%</label>
              <input type="range" min="0" max="100" value={minProbability || 0} onChange={(e) => setMinProbability(Number(e.target.value))} className="w-full accent-primary h-2 mt-2" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Min Lead Score: {scoreMin}</label>
              <input type="range" min="0" max="25" value={scoreMin} onChange={(e) => setScoreMin(Number(e.target.value))} className="w-full accent-primary h-2 mt-2" />
            </div>
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm font-medium text-foreground">Category</label>
                <button onClick={clearFilters} className="text-[10px] text-primary hover:underline flex items-center gap-1">
                  <X className="w-2.5 h-2.5" /> Clear All Filters
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button key={cat} onClick={() => toggleCategory(cat)}
                    className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all ${
                      selectedCategory.includes(cat) ? "bg-primary text-primary-foreground shadow-sm" : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
        {/* Table */}
        <div className="card-premium overflow-hidden">
          {isLoading ? (
            <div className="p-12 text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-primary" />
              <p className="text-muted-foreground">Searching for leads...</p>
            </div>
          ) : leads.length === 0 ? (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No leads found</h3>
              <p className="text-muted-foreground mt-1">Try adjusting your filters.</p>
              <button onClick={clearFilters} className="btn-primary mt-4">Clear Filters</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Username</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Followers</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Category</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Website</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Engagement</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Prob %</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {leads.map((lead: any) => (
                    <tr key={lead.id} className="border-b border-border table-row-hover">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{lead.username}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{lead.followers?.toLocaleString()}</td>
                      <td className="px-6 py-4"><span className="badge-status bg-primary/10 text-primary capitalize">{lead.category}</span></td>
                      <td className="px-6 py-4">
                        <span className={`text-[11px] font-medium px-2 py-0.5 rounded-full ${
                          lead.website_type === 'none' ? 'bg-orange-500/10 text-orange-500' : 
                          lead.website_type === 'whatsapp_only' ? 'bg-green-500/10 text-green-500' : 
                          'bg-blue-500/10 text-blue-500'
                        }`}>
                          {lead.website_type?.replace('_', ' ')}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{lead.engagement_rate}%</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-foreground">{lead.conversion_probability}%</span>
                          <div className="w-12 h-1 bg-muted rounded-full overflow-hidden">
                            <div className={`h-full ${lead.conversion_probability > 70 ? 'bg-green-500' : lead.conversion_probability > 40 ? 'bg-primary' : 'bg-muted-foreground'}`} style={{ width: `${lead.conversion_probability}%` }} />
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => saveMutation.mutate(lead.id)}
                            title="Save Lead"
                            className={`p-2 rounded-lg hover:bg-muted transition-colors ${saveMutation.isPending ? 'opacity-50' : ''}`}
                            disabled={saveMutation.isPending}
                          >
                            <Bookmark className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button
                            onClick={() => {
                              setSelectedLead(lead);
                              generatePersonalizedMutation.mutate(lead.id);
                            }}
                            title="Generate Personalized Outreach"
                            className={`p-2 rounded-lg hover:bg-muted transition-colors text-primary ${isGeneratingPersonalized === lead.id ? 'animate-spin' : ''}`}
                            disabled={isGeneratingPersonalized !== null}
                          >
                            <Zap className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => generateMutation.mutate(lead.id)}
                            title="Quick Message"
                            className={`p-2 rounded-lg hover:bg-muted transition-colors ${isGenerating === lead.id ? 'animate-pulse' : ''}`}
                            disabled={isGenerating !== null}
                          >
                            <MessageSquare className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button onClick={() => setSelectedLead(lead)} className="p-2 rounded-lg hover:bg-muted">
                            <Eye className="w-4 h-4 text-muted-foreground" />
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

        {/* Generated Messages Modal */}
        {generatedMessages && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[70] flex items-center justify-center p-4">
            <div className="bg-card border border-border rounded-xl shadow-2xl p-6 w-full max-w-2xl max-h-[80vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold">Generated Messages</h2>
                <button onClick={() => setGeneratedMessages(null)} className="p-2 hover:bg-muted rounded-lg"><X /></button>
              </div>
              <div className="space-y-4">
                {generatedMessages.map((msg, idx) => (
                  <div key={idx} className="p-4 bg-muted/50 rounded-lg border border-border">
                    <p className="text-sm whitespace-pre-wrap mb-3">{msg}</p>
                    <button
                      onClick={() => { navigator.clipboard.writeText(msg); toast.success("Copied!"); }}
                      className="text-primary text-xs font-semibold hover:underline"
                    >
                      Copy to clipboard
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Lead Details Modal etc... */}
      </div>
    </DashboardLayout>
  );
};

export default LeadSearch;
