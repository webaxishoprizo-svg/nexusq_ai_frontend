import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Search, Bookmark, Eye, MessageSquare, X, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

const categories = ["fashion", "beauty", "electronics", "food", "home", "other"];
const followerRanges = ["50k – 100k", "100k – 300k", "300k+"];

const mockLeads = [
  { id: 1, username: "@stylebyanna", followers: "125K", category: "fashion", score: 92, bio: "Fashion influencer & stylist. Collabs with top brands.", saved: false },
  { id: 2, username: "@beautywithsara", followers: "340K", category: "beauty", score: 88, bio: "Skincare & beauty tips. 500+ brand partnerships.", saved: false },
  { id: 3, username: "@techreviewhub", followers: "89K", category: "electronics", score: 76, bio: "Honest tech reviews. Featured on TechCrunch.", saved: false },
  { id: 4, username: "@foodiejake", followers: "210K", category: "food", score: 85, bio: "Food content creator. 200+ restaurant features.", saved: false },
  { id: 5, username: "@homedecordaily", followers: "156K", category: "home", score: 80, bio: "Interior design inspiration. Modern minimalist style.", saved: false },
  { id: 6, username: "@glowupskin", followers: "420K", category: "beauty", score: 94, bio: "Dermatologist-approved skincare routines.", saved: false },
  { id: 7, username: "@fitfashionista", followers: "78K", category: "fashion", score: 72, bio: "Athleisure meets high fashion. Workout style tips.", saved: false },
  { id: 8, username: "@gadgetguru", followers: "305K", category: "electronics", score: 90, bio: "Latest gadgets unboxed. 1M+ views monthly.", saved: false },
];

const LeadSearch = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string[]>([]);
  const [selectedRange, setSelectedRange] = useState("");
  const [scoreMin, setScoreMin] = useState(0);
  const [selectedLead, setSelectedLead] = useState<typeof mockLeads[0] | null>(null);
  const [leads, setLeads] = useState(mockLeads);

  const toggleCategory = (cat: string) => {
    setSelectedCategory((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const saveLead = (id: number) => {
    setLeads((prev) => prev.map((l) => l.id === id ? { ...l, saved: !l.saved } : l));
    const lead = leads.find((l) => l.id === id);
    if (lead?.saved) {
      toast.info(`Removed ${lead.username} from saved leads`);
    } else {
      toast.success(`Saved ${lead?.username} to your leads`);
    }
  };

  const generateMessage = (username: string) => {
    toast.success(`AI message generated for ${username}`);
  };

  const filteredLeads = leads.filter((lead) => {
    if (searchQuery && !lead.username.toLowerCase().includes(searchQuery.toLowerCase()) && !lead.bio.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    if (selectedCategory.length > 0 && !selectedCategory.includes(lead.category)) return false;
    if (lead.score < scoreMin) return false;
    return true;
  });

  const clearFilters = () => {
    setSearchQuery("");
    setSelectedCategory([]);
    setSelectedRange("");
    setScoreMin(0);
  };

  const hasFilters = searchQuery || selectedCategory.length > 0 || selectedRange || scoreMin > 0;

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Lead Search</h1>
            <p className="text-muted-foreground mt-1">Discover and qualify potential leads.</p>
          </div>
          <div className="text-sm text-muted-foreground">
            {filteredLeads.length} lead{filteredLeads.length !== 1 ? "s" : ""} found
          </div>
        </div>

        {/* Filters */}
        <div className="card-premium p-6 space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-foreground uppercase tracking-wider">Filters</h3>
            {hasFilters && (
              <button onClick={clearFilters} className="text-xs text-primary hover:underline">Clear all</button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Keyword</label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input type="text" placeholder="Search leads..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="input-field pl-10" />
              </div>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Follower Range</label>
              <select value={selectedRange} onChange={(e) => setSelectedRange(e.target.value)} className="input-field">
                <option value="">All ranges</option>
                {followerRanges.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Min Lead Score: {scoreMin}</label>
              <input type="range" min="0" max="100" value={scoreMin} onChange={(e) => setScoreMin(Number(e.target.value))} className="w-full accent-primary h-2 mt-2" />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground mb-1.5 block">Category</label>
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button key={cat} onClick={() => toggleCategory(cat)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize transition-all duration-200 ${
                      selectedCategory.includes(cat) ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"
                    }`}
                  >{cat}</button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Table */}
        <div className="card-premium overflow-hidden">
          {filteredLeads.length === 0 ? (
            <div className="p-12 text-center">
              <Search className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No leads found</h3>
              <p className="text-muted-foreground mt-1">Try adjusting your filters to find more leads.</p>
              <button onClick={clearFilters} className="btn-primary mt-4">Clear Filters</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Username</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Followers</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Category</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Lead Score</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden lg:table-cell">Bio</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredLeads.map((lead) => (
                    <tr key={lead.id} className="border-b border-border table-row-hover">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{lead.username}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground">{lead.followers}</td>
                      <td className="px-6 py-4"><span className="badge-status bg-primary/10 text-primary capitalize">{lead.category}</span></td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="w-10 h-1.5 bg-muted rounded-full overflow-hidden">
                            <div className="h-full bg-primary rounded-full transition-all" style={{ width: `${lead.score}%` }} />
                          </div>
                          <span className="text-sm font-medium text-foreground">{lead.score}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground max-w-[200px] truncate hidden lg:table-cell">{lead.bio}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => saveLead(lead.id)} className={`p-2 rounded-lg transition-colors ${lead.saved ? "bg-primary/10" : "hover:bg-muted"}`} title={lead.saved ? "Unsave Lead" : "Save Lead"}>
                            {lead.saved ? <CheckCircle2 className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4 text-muted-foreground" />}
                          </button>
                          <button onClick={() => setSelectedLead(lead)} className="p-2 rounded-lg hover:bg-muted transition-colors" title="View Details">
                            <Eye className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button onClick={() => generateMessage(lead.username)} className="p-2 rounded-lg hover:bg-muted transition-colors" title="Generate Message">
                            <MessageSquare className="w-4 h-4 text-muted-foreground" />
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

        {/* Lead Detail Modal */}
        {selectedLead && (
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={() => setSelectedLead(null)}>
            <div className="bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-md animate-scale-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-foreground">Lead Details</h2>
                <button onClick={() => setSelectedLead(null)} className="p-1 rounded-lg hover:bg-muted transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center">
                    <span className="text-lg font-bold text-primary">{selectedLead.username.charAt(1).toUpperCase()}</span>
                  </div>
                  <div>
                    <p className="text-foreground font-semibold text-lg">{selectedLead.username}</p>
                    <p className="text-muted-foreground text-sm">{selectedLead.followers} followers</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="card-premium p-3">
                    <span className="text-xs text-muted-foreground">Category</span>
                    <p className="mt-0.5"><span className="badge-status bg-primary/10 text-primary capitalize">{selectedLead.category}</span></p>
                  </div>
                  <div className="card-premium p-3">
                    <span className="text-xs text-muted-foreground">Lead Score</span>
                    <p className="text-foreground font-bold text-xl mt-0.5">{selectedLead.score}<span className="text-sm font-normal text-muted-foreground">/100</span></p>
                  </div>
                </div>
                <div>
                  <span className="text-xs text-muted-foreground">Bio</span>
                  <p className="text-sm text-foreground mt-1">{selectedLead.bio}</p>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => { saveLead(selectedLead.id); setSelectedLead(null); }} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <Bookmark className="w-4 h-4" /> Save Lead
                </button>
                <button onClick={() => { generateMessage(selectedLead.username); setSelectedLead(null); }} className="btn-secondary flex-1 flex items-center justify-center gap-2">
                  <MessageSquare className="w-4 h-4" /> Generate Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default LeadSearch;
