import { DashboardLayout } from "@/components/DashboardLayout";
import { Copy, Pencil } from "lucide-react";

const messages = [
  { id: 1, lead: "@stylebyanna", message: "Hi Anna! We love your fashion content and think you'd be a perfect fit for our new collection. Would you be interested in a collaboration?", createdDate: "2025-03-08" },
  { id: 2, lead: "@beautywithsara", message: "Hey Sara! Your skincare tutorials are amazing. We'd love to send you our latest product line for a review. Interested?", createdDate: "2025-03-07" },
  { id: 3, lead: "@techreviewhub", message: "Hi there! We have a new gadget launching next month and would love your honest review. Can we chat about it?", createdDate: "2025-03-06" },
  { id: 4, lead: "@foodiejake", message: "Hey Jake! Your restaurant features are incredible. We're opening a new venue and would love to invite you for an exclusive tasting.", createdDate: "2025-03-05" },
  { id: 5, lead: "@glowupskin", message: "Hello! Your dermatologist-backed content is exactly what our brand stands for. Let's discuss a partnership opportunity!", createdDate: "2025-03-04" },
];

const Messages = () => {
  const copyMessage = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Messages</h1>
          <p className="text-muted-foreground mt-1">View and manage AI-generated outreach messages.</p>
        </div>

        <div className="card-premium overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/30">
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Lead</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Message</th>
                  <th className="text-left px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Created Date</th>
                  <th className="text-right px-6 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id} className="border-b border-border table-row-hover">
                    <td className="px-6 py-4 text-sm font-medium text-foreground">{msg.lead}</td>
                    <td className="px-6 py-4 text-sm text-muted-foreground max-w-[400px]">
                      <p className="line-clamp-2">{msg.message}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">{msg.createdDate}</td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-end gap-1">
                        <button onClick={() => copyMessage(msg.message)} className="p-2 rounded-lg hover:bg-muted transition-colors" title="Copy">
                          <Copy className="w-4 h-4 text-muted-foreground" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-muted transition-colors" title="Edit">
                          <Pencil className="w-4 h-4 text-muted-foreground" />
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

export default Messages;
