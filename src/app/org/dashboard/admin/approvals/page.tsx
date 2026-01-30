"use client";

import { CheckCircle, XCircle, Clock, Filter, FileText, DollarSign, Calendar } from "lucide-react";

export default function AdminApprovals() {
    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Approvals Queue</h1>
                    <p className="text-zinc-400">Manage pending requests from your team.</p>
                </div>
                <div className="flex gap-2">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-colors">
                        History
                    </button>
                </div>
            </div>

            <div className="flex gap-4 mb-4 overflow-x-auto pb-2">
                {['All Requests', 'Time Off', 'Expenses', 'Project Access', 'Documents'].map((tab, i) => (
                    <button key={i} className={`px-4 py-2 rounded-full text-xs font-bold border whitespace-nowrap transition-colors ${i === 0 ? 'bg-indigo-600 border-indigo-500 text-white' : 'bg-black/40 border-white/10 text-zinc-500 hover:text-zinc-300 hover:border-white/20'}`}>
                        {tab} {i === 0 && '(5)'}
                    </button>
                ))}
            </div>

            <div className="space-y-4">
                {[
                    { type: "Time Off", user: "John Doe", title: "Personal Leave", date: "Nov 12 - Nov 14", icon: Calendar, color: "text-purple-400", time: "2h ago" },
                    { type: "Expense", user: "Alice Chen", title: "Software License", date: "$299.00 - Figma", icon: DollarSign, color: "text-emerald-400", time: "5h ago" },
                    { type: "Project", user: "Mike Ross", title: "Access Request", date: "Internal Admin Tools", icon: FileText, color: "text-blue-400", time: "1d ago" },
                ].map((item, i) => (
                    <div key={i} className="p-5 rounded-2xl bg-zinc-900/80 backdrop-blur-sm border border-white/5 flex flex-col md:flex-row md:items-center justify-between gap-6 group hover:border-indigo-500/30 transition-all shadow-sm">
                        <div className="flex items-start gap-5">
                            <div className="w-12 h-12 rounded-2xl bg-zinc-800/50 flex items-center justify-center border border-white/5 group-hover:bg-zinc-800 transition-colors">
                                <item.icon className={`w-5 h-5 ${item.color}`} />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded border border-white/5 bg-zinc-800/50 ${item.color.replace('text', 'text').replace('400', '300')}`}>{item.type}</span>
                                    <span className="text-[10px] text-zinc-500 flex items-center gap-1"><Clock className="w-3 h-3" /> {item.time}</span>
                                </div>
                                <h3 className="font-bold text-white text-lg group-hover:text-indigo-400 transition-colors">{item.title}</h3>
                                <p className="text-sm text-zinc-400 mt-0.5"><span className="text-zinc-300 font-medium">{item.user}</span> • {item.date}</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white hover:bg-zinc-800 transition-all font-medium text-sm">
                                <XCircle className="w-4 h-4" /> Reject
                            </button>
                            <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 transition-all font-medium text-sm shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/40 hover:-translate-y-0.5">
                                <CheckCircle className="w-4 h-4" /> Approve
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
