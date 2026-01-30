import { Headphones, AlertCircle, Clock, CheckCircle, Plus, Search } from "lucide-react";



export default async function SupportTickets() {
    const tickets = [
        { id: "TKT-001", org: "Acme Corp", subject: "Login issues", priority: "Urgent", status: "Open", created: "2 hours ago", assignee: "John Doe" },
        { id: "TKT-002", org: "TechStart Inc", subject: "Billing question", priority: "High", status: "In Progress", created: "5 hours ago", assignee: "Jane Smith" },
        { id: "TKT-003", org: "Design Studio", subject: "Feature request", priority: "Normal", status: "Open", created: "1 day ago", assignee: "Unassigned" },
        { id: "TKT-004", org: "Global Solutions", subject: "Data export", priority: "Low", status: "Resolved", created: "2 days ago", assignee: "Mike Johnson" },
    ];

    const stats = {
        open: tickets.filter(t => t.status === 'Open').length,
        inProgress: tickets.filter(t => t.status === 'In Progress').length,
        resolved: tickets.filter(t => t.status === 'Resolved').length,
        urgent: tickets.filter(t => t.priority === 'Urgent').length,
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Support & Ticketing</h1>
                    <p className="text-zinc-400">Manage support requests from your client organizations.</p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" /> New Ticket
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Open</div>
                            <div className="text-3xl font-bold text-white">{stats.open}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-yellow-500/10 text-yellow-400">
                            <Clock className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">In Progress</div>
                            <div className="text-3xl font-bold text-white">{stats.inProgress}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <CheckCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Resolved</div>
                            <div className="text-3xl font-bold text-white">{stats.resolved}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-red-500/10 text-red-400">
                            <AlertCircle className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Urgent</div>
                            <div className="text-3xl font-bold text-white">{stats.urgent}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tickets Table */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-white/5 bg-zinc-900/50 backdrop-blur flex justify-between items-center">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                            className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                            placeholder="Search tickets..."
                        />
                    </div>
                    <div className="flex gap-2">
                        <select className="bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                            <option>All Status</option>
                            <option>Open</option>
                            <option>In Progress</option>
                            <option>Resolved</option>
                        </select>
                        <select className="bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:outline-none">
                            <option>All Priority</option>
                            <option>Urgent</option>
                            <option>High</option>
                            <option>Normal</option>
                            <option>Low</option>
                        </select>
                    </div>
                </div>

                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                        <tr>
                            <th className="px-6 py-4">Ticket ID</th>
                            <th className="px-6 py-4">Organization</th>
                            <th className="px-6 py-4">Subject</th>
                            <th className="px-6 py-4">Priority</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Assignee</th>
                            <th className="px-6 py-4">Created</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {tickets.map((ticket) => (
                            <tr key={ticket.id} className="hover:bg-white/5 transition-colors cursor-pointer group">
                                <td className="px-6 py-4">
                                    <span className="font-mono text-indigo-400 font-bold">{ticket.id}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white font-medium">{ticket.org}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white group-hover:text-indigo-400 transition-colors">{ticket.subject}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${ticket.priority === 'Urgent' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                                            ticket.priority === 'High' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                                                ticket.priority === 'Normal' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                                    'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                                        }`}>{ticket.priority}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${ticket.status === 'Open' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                            ticket.status === 'In Progress' ? 'bg-yellow-500/10 text-yellow-400 border border-yellow-500/20' :
                                                'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                        }`}>{ticket.status}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 text-sm">{ticket.assignee}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 text-sm">{ticket.created}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
