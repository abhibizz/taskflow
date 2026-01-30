"use client";

import { MessageSquare, MoreHorizontal } from "lucide-react";

const TEAM = [
    { name: "Sarah Connor", role: "Manager", status: "online", img: "from-pink-500 to-rose-500" },
    { name: "John Wick", role: "Doer", status: "busy", img: "from-slate-500 to-zinc-500" },
    { name: "Ellen Ripley", role: "Admin", status: "offline", img: "from-blue-500 to-indigo-500" },
];

export default function TeamControlPanel() {
    return (
        <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white">Team Status</h3>
                <button className="text-zinc-500 hover:text-white transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            <div className="space-y-4">
                {TEAM.map((member, i) => (
                    <div key={i} className="flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${member.img} flex items-center justify-center text-xs font-bold text-white ring-2 ring-black`}>
                                    {member.name.charAt(0)}
                                </div>
                                <div className={`absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 border-2 border-black rounded-full ${member.status === "online" ? "bg-emerald-500" :
                                        member.status === "busy" ? "bg-red-500" : "bg-zinc-600"
                                    }`}></div>
                            </div>
                            <div>
                                <div className="text-sm font-medium text-white">{member.name}</div>
                                <div className="text-[10px] uppercase tracking-wider font-bold text-zinc-500">{member.role}</div>
                            </div>
                        </div>

                        <button className="opacity-0 group-hover:opacity-100 p-2 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white transition-all">
                            <MessageSquare className="w-4 h-4" />
                        </button>
                    </div>
                ))}
            </div>

            <button className="w-full mt-4 py-3 rounded-lg border border-dashed border-white/10 text-zinc-500 text-xs font-medium hover:bg-white/5 hover:text-white transition-colors">
                + Invite New Member
            </button>
        </div>
    );
}
