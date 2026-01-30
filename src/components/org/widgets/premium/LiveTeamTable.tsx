"use client";

import { MoreHorizontal, Settings, User } from "lucide-react";

const MEMBERS = [
    { name: "Sarah Smith", status: "Online", task: "API Integration", duration: "1h", role: "Manager", img: "https://i.pravatar.cc/150?u=a" },
    { name: "Cody Fisher", status: "In Meeting", task: "Sprint Planning", duration: "-", role: "Admin", img: "https://i.pravatar.cc/150?u=b" },
    { name: "Robert Fox", status: "Online", task: "Code Review", duration: "2h", role: "Doer", img: "https://i.pravatar.cc/150?u=c" },
    { name: "Cody Lane", status: "Offline", task: "-", duration: "40m", role: "Doer", img: "https://i.pravatar.cc/150?u=d" },
];

export default function LiveTeamTable() {
    return (
        <div className="rounded-3xl bg-zinc-900 border border-white/5 overflow-hidden">
            <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                <h3 className="font-bold text-white flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse"></span>
                    Live Team Status
                </h3>
                <button className="text-zinc-500 hover:text-white transition-colors">
                    <MoreHorizontal className="w-5 h-5" />
                </button>
            </div>

            <div className="p-2 overflow-x-auto">
                <table className="w-full text-left text-sm min-w-[600px]">
                    <thead>
                        <tr className="text-zinc-500 border-b border-white/5">
                            <th className="px-4 py-3 font-medium">Member</th>
                            <th className="px-4 py-3 font-medium">Status</th>
                            <th className="px-4 py-3 font-medium">Current Task</th>
                            <th className="px-4 py-3 font-medium text-right">Duration</th>
                            <th className="px-4 py-3"></th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {MEMBERS.map((m, i) => (
                            <tr key={i} className="group hover:bg-white/5 transition-colors">
                                <td className="px-4 py-3">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-full bg-zinc-800 overflow-hidden">
                                            {/* Fallback avatar */}
                                            <div className="w-full h-full flex items-center justify-center text-xs font-bold text-zinc-500">
                                                {m.name.charAt(0)}
                                            </div>
                                        </div>
                                        <span className="font-bold text-zinc-300">{m.name}</span>
                                    </div>
                                </td>
                                <td className="px-4 py-3">
                                    <span className={`px-2 py-1 rounded-md text-xs font-bold border ${m.status === "Online" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                        m.status === "In Meeting" ? "bg-amber-500/10 text-amber-400 border-amber-500/20" :
                                            "bg-zinc-700/30 text-zinc-500 border-zinc-700/50"
                                        }`}>
                                        {m.status}
                                    </span>
                                </td>
                                <td className="px-4 py-3 text-zinc-400">{m.task}</td>
                                <td className="px-4 py-3 text-right font-mono text-zinc-500">{m.duration}</td>
                                <td className="px-4 py-3 text-right">
                                    <button className="text-zinc-600 hover:text-white p-1.5 rounded-lg hover:bg-white/10 transition-colors">
                                        <Settings className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
