"use client";

import { MessageSquare, ArrowRight } from "lucide-react";

const TEAM = [
    { name: "Sarah Smith", role: "Manager", tasks: 7 },
    { name: "Cody Fisher", role: "Frontend", tasks: 5 },
    { name: "Robert Fox", role: "Frontend", tasks: 4 },
    { name: "Cody Lane", role: "Writing", tasks: 2 },
];

export default function TeamMembersList() {
    return (
        <div className="rounded-3xl bg-zinc-900 border border-white/5 p-6 h-full flex flex-col justify-between">
            <div>
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-white text-lg">Team Members</h3>
                    <button className="text-xs font-bold text-zinc-500 hover:text-white transition-colors flex items-center gap-1">
                        View All <ArrowRight className="w-3 h-3" />
                    </button>
                </div>

                <div className="space-y-5">
                    {TEAM.map((m, i) => (
                        <div key={i} className="flex items-center justify-between group cursor-pointer">
                            <div className="flex items-center gap-3">
                                <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-500">
                                    {m.name.charAt(0)}
                                </div>
                                <div>
                                    <h4 className="font-bold text-zinc-300 text-sm group-hover:text-white transition-colors">{m.name}</h4>
                                    <p className="text-[10px] text-zinc-500">{m.role}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="text-[10px] text-zinc-600 font-medium">{m.tasks} Tasks</span>
                                <MessageSquare className="w-3 h-3 text-zinc-700 group-hover:text-zinc-400 transition-colors" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <button className="w-full mt-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-xs font-bold text-zinc-400 hover:text-white transition-colors">
                View All
            </button>
        </div>
    );
}
