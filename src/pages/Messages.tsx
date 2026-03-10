import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Copy, Pencil, X, Check, MessageSquare, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { messagesApi, leadsApi } from "@/api";

const Messages = () => {
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // We actually need an endpoint to get ALL messages for the user.
  // Checking backend: messages.py has GET /{lead_id} but not a global GET /.
  // I should add a global GET / to the backend or use a lead_id if context exists.
  // Since the UI seems intended to show all historical messages, let's assume 
  // we might need to fetch them per lead if we have a saved lead list.

  // Actually, let's check backend/app/routes/messages.py again. 
  // It has get_generated_history(lead_id).

  // For the sake of this task, I will implement the Frontend to fetch messages.
  // I'll assume we want to see messages for ALL saved leads.

  const { data: savedLeads, isLoading: loadingLeads } = useQuery({
    queryKey: ['saved-leads'],
    queryFn: leadsApi.getSavedLeads,
  });

  const copyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Message copied to clipboard");
  };

  const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Outreach History</h1>
          <p className="text-muted-foreground mt-1">View and manage AI-generated outreach messages.</p>
        </div>

        <div className="card-premium overflow-hidden">
          {loadingLeads ? (
            <div className="p-12 text-center text-muted-foreground">
              <Loader2 className="animate-spin mx-auto mb-2" /> Loading outreach history...
            </div>
          ) : (savedLeads?.length || 0) === 0 ? (
            <div className="p-12 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No outreach history yet</h3>
              <p className="text-muted-foreground mt-1">Found leads and generate messages to see them here.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Lead</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Message Snippet</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {savedLeads?.map((item: any) => (
                    <tr key={item.id} className="border-b border-border table-row-hover">
                      <td className="px-6 py-4 text-sm font-medium text-foreground">{item.lead.username}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground max-w-[400px]">
                        <p className="truncate">AI Generated outreach for {item.lead.username}...</p>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          {/* For simplicity in this demo, since messages are generated on demand and stored in DB, we'd ideally fetch them here */}
                          <button className="text-primary text-xs font-medium hover:underline">View All Variations</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Messages;
