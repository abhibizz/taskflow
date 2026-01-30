import { Bell, Plus, Send } from "lucide-react";



export default async function Notifications() {
    const announcements = [
        { id: "ann_1", title: "New Feature Release", message: "Advanced analytics now available", sent: "2 hours ago", recipients: 24 },
        { id: "ann_2", title: "Maintenance Window", message: "Scheduled maintenance on Sunday", sent: "1 day ago", recipients: 24 },
        { id: "ann_3", title: "Security Update", message: "Important security patch deployed", sent: "3 days ago", recipients: 24 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Notifications & Announcements</h1>
                    <p className="text-zinc-400">Broadcast messages to your client organizations.</p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New Announcement
                </button>
            </div>

            {/* Recent Announcements */}
            <div className="space-y-4">
                {announcements.map((announcement) => (
                    <div key={announcement.id} className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl hover:border-indigo-500/20 transition-all">
                        <div className="flex items-start justify-between">
                            <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                    <Bell className="w-5 h-5 text-indigo-400" />
                                    <h3 className="text-lg font-bold text-white">{announcement.title}</h3>
                                </div>
                                <p className="text-zinc-400 mb-3">{announcement.message}</p>
                                <div className="flex items-center gap-4 text-sm text-zinc-500">
                                    <span className="flex items-center gap-1">
                                        <Send className="w-4 h-4" />
                                        Sent {announcement.sent}
                                    </span>
                                    <span>•</span>
                                    <span>{announcement.recipients} recipients</span>
                                </div>
                            </div>
                            <span className="bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full text-xs font-bold border border-emerald-500/20">
                                Sent
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
