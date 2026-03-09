import { useState } from "react";
import { DashboardLayout } from "@/components/DashboardLayout";
import { Copy, Pencil, X, Check, MessageSquare } from "lucide-react";
import { toast } from "sonner";

const initialMessages = [
  { id: 1, lead: "@stylebyanna", message: "Hi Anna! We love your fashion content and think you'd be a perfect fit for our new collection. Would you be interested in a collaboration?", createdDate: "2025-03-08" },
  { id: 2, lead: "@beautywithsara", message: "Hey Sara! Your skincare tutorials are amazing. We'd love to send you our latest product line for a review. Interested?", createdDate: "2025-03-07" },
  { id: 3, lead: "@techreviewhub", message: "Hi there! We have a new gadget launching next month and would love your honest review. Can we chat about it?", createdDate: "2025-03-06" },
  { id: 4, lead: "@foodiejake", message: "Hey Jake! Your restaurant features are incredible. We're opening a new venue and would love to invite you for an exclusive tasting.", createdDate: "2025-03-05" },
  { id: 5, lead: "@glowupskin", message: "Hello! Your dermatologist-backed content is exactly what our brand stands for. Let's discuss a partnership opportunity!", createdDate: "2025-03-04" },
];

const Messages = () => {
  const [messages, setMessages] = useState(initialMessages);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  const copyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Message copied to clipboard");
  };

  const startEdit = (msg: typeof initialMessages[0]) => {
    setEditingId(msg.id);
    setEditText(msg.message);
  };

  const saveEdit = () => {
    if (editingId === null) return;
    setMessages((prev) => prev.map((m) => m.id === editingId ? { ...m, message: editText } : m));
    setEditingId(null);
    setEditText("");
    toast.success("Message updated");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText("");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground mt-1">View and manage AI-generated outreach messages.</p>
        </div>

        <div className="card-premium overflow-hidden">
          {messages.length === 0 ? (
            <div className="p-12 text-center">
              <MessageSquare className="w-12 h-12 text-muted-foreground/30 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground">No messages yet</h3>
              <p className="text-muted-foreground mt-1">Generate messages from the Lead Search page.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Lead</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Message</th>
                    <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:table-cell">Created Date</th>
                    <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {messages.map((msg) => (
                    <tr key={msg.id} className="border-b border-border table-row-hover">
                      <td className="px-6 py-4 text-sm font-medium text-foreground whitespace-nowrap">{msg.lead}</td>
                      <td className="px-6 py-4 text-sm text-muted-foreground max-w-[400px]">
                        <p className="line-clamp-2">{msg.message}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-muted-foreground whitespace-nowrap hidden md:table-cell">{msg.createdDate}</td>
                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-1">
                          <button onClick={() => copyMessage(msg.message)} className="p-2 rounded-lg hover:bg-muted transition-colors" title="Copy">
                            <Copy className="w-4 h-4 text-muted-foreground" />
                          </button>
                          <button onClick={() => startEdit(msg)} className="p-2 rounded-lg hover:bg-muted transition-colors" title="Edit">
                            <Pencil className="w-4 h-4 text-muted-foreground" />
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

        {/* Edit Message Modal */}
        {editingId !== null && (
          <div className="fixed inset-0 bg-foreground/20 backdrop-blur-sm z-[60] flex items-center justify-center p-4 animate-fade-in" onClick={cancelEdit}>
            <div className="bg-card rounded-xl border border-border shadow-xl p-6 w-full max-w-lg animate-scale-in" onClick={(e) => e.stopPropagation()}>
              <div className="flex items-center justify-between mb-5">
                <h2 className="text-xl font-bold text-foreground">Edit Message</h2>
                <button onClick={cancelEdit} className="p-1 rounded-lg hover:bg-muted transition-colors">
                  <X className="w-5 h-5 text-muted-foreground" />
                </button>
              </div>
              <div>
                <label className="text-sm font-medium text-foreground mb-1.5 block">
                  Message for {messages.find((m) => m.id === editingId)?.lead}
                </label>
                <textarea
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  rows={6}
                  className="input-field resize-none"
                  autoFocus
                />
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={cancelEdit} className="btn-secondary flex-1">Cancel</button>
                <button onClick={saveEdit} className="btn-primary flex-1 flex items-center justify-center gap-2">
                  <Check className="w-4 h-4" /> Save Changes
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
};

export default Messages;
