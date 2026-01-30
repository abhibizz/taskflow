"use client";

import { Check, MessageSquare, ArrowRight } from "lucide-react";

export default function ApprovalsPanel() {
    return (
        <div className="rounded-3xl bg-zinc-900 border border-white/5 p-6 h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white text-lg">Pending Approvals</h3>
                <button className="text-xs font-bold text-zinc-500 hover:text-white transition-colors flex items-center gap-1">
                    View All <ArrowRight className="w-3 h-3" />
                </button>
            </div>

            <div className="space-y-4 flex-1">
                {[1, 2].map((i) => (
                    <div key={i} className="p-4 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-all group">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-2">
                                <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-zinc-800 text-zinc-400 border border-zinc-700">Design</span>
                                <h4 className="font-bold text-zinc-200 text-sm">UI Design Review</h4>
                            </div>
                            <div className="text-[10px] text-zinc-500 flex items-center gap-1">
                                2h ago <MessageSquare className="w-3 h-3" />
                            </div>
                        </div>

                        <p className="text-xs text-zinc-500 mb-4">Submitted by Charlie Day</p>

                        <div className="grid grid-cols-3 gap-2">
                            <button className="col-span-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 rounded-lg py-1.5 text-xs font-bold transition-colors">
                                Approve
                            </button>
                            <button className="col-span-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 rounded-lg py-1.5 text-xs font-bold transition-colors">
                                Discuss
                            </button>
                            <button className="col-span-1 bg-zinc-800 hover:bg-zinc-700 text-zinc-400 rounded-lg py-1.5 text-xs font-bold transition-colors">
                                Review
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
