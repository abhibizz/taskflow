"use client";

import { FolderOpen, MoreHorizontal, AlertTriangle, CheckCircle, Clock } from "lucide-react";

export default function AdminProjectsPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Projects Oversight</h1>
                    <p className="text-zinc-400">High-level view of all organization initiatives.</p>
                </div>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-zinc-400 uppercase text-xs">
                            <tr>
                                <th className="px-6 py-4 font-semibold">Project Name</th>
                                <th className="px-6 py-4 font-semibold">Lead</th>
                                <th className="px-6 py-4 font-semibold">Status</th>
                                <th className="px-6 py-4 font-semibold">Progress</th>
                                <th className="px-6 py-4 font-semibold text-right">Deadline</th>
                                <th className="px-6 py-4 font-semibold text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {[
                                { name: "Consumer App v2.0", lead: "Alice Chen", status: "In Progress", progress: 65, date: "Dec 20, 2024", color: "text-blue-400" },
                                { name: "Internal Admin Tools", lead: "Mike Ross", status: "Delayed", progress: 30, date: "Nov 15, 2024", color: "text-red-400" },
                                { name: "Marketing Website Refresh", lead: "Sarah Lee", status: "Review", progress: 95, date: "Oct 30, 2024", color: "text-purple-400" },
                                { name: "Q4 Security Audit", lead: "David Kim", status: "Planning", progress: 10, date: "Jan 10, 2025", color: "text-zinc-400" },
                            ].map((proj, i) => (
                                <tr key={i} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400">
                                                <FolderOpen className="w-4 h-4" />
                                            </div>
                                            <div className="font-bold text-white group-hover:text-indigo-400 transition-colors">{proj.name}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-300">{proj.lead}</td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border border-white/5 bg-zinc-800 ${proj.color}`}>
                                            {proj.status === "Delayed" && <AlertTriangle className="w-3 h-3" />}
                                            {proj.status === "Review" && <CheckCircle className="w-3 h-3" />}
                                            {proj.status === "In Progress" && <Clock className="w-3 h-3" />}
                                            {proj.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 w-48">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                                <div className={`h-full rounded-full ${proj.status === 'Delayed' ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${proj.progress}%` }} />
                                            </div>
                                            <span className="text-xs font-mono text-zinc-500 w-8">{proj.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-right font-mono text-zinc-400">{proj.date}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-1 hover:bg-white/10 rounded text-zinc-500 hover:text-white transition-colors">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
