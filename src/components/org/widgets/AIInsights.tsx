"use client";

import {
    Sparkles,
    TrendingUp,
    AlertTriangle,
    ArrowRight
} from "lucide-react";

export default function AIInsights() {
    return (
        <div className="p-6 rounded-xl bg-gradient-to-br from-zinc-900 to-zinc-900/50 border border-indigo-500/20 shadow-[0_0_40px_-10px_rgba(79,70,229,0.1)] relative overflow-hidden group">
            {/* Background Glow */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-indigo-500/20 blur-3xl rounded-full group-hover:bg-indigo-500/30 transition-all duration-700"></div>

            <div className="flex justify-between items-start mb-6 relative">
                <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-indigo-400 fill-indigo-400/20 animate-pulse" />
                    <h3 className="font-bold text-white tracking-wide">AI Insights</h3>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-indigo-300 bg-indigo-500/10 px-2 py-1 rounded border border-indigo-500/20">
                    Beta
                </span>
            </div>

            <div className="space-y-4 relative">
                {/* Score */}
                <div className="flex items-end justify-between">
                    <div>
                        <p className="text-sm text-zinc-400">
                            &quot;Risk&quot; detected in Design Team. Potential &quot;Burnout&quot; signals.
                        </p>
                        <div className="text-4xl font-bold text-white">92<span className="text-lg text-zinc-600 font-normal">/100</span></div>
                    </div>
                    <div className="text-emerald-400 flex items-center gap-1 text-sm font-bold bg-emerald-500/10 px-2 py-1 rounded">
                        <TrendingUp className="w-3 h-3" /> +14%
                    </div>
                </div>

                {/* Risk Alert */}
                <div className="p-3 rounded-lg bg-red-500/5 border border-red-500/10 flex gap-3 items-start">
                    <AlertTriangle className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                        <div className="text-xs font-bold text-red-200">Deadline Risk</div>
                        <p className="text-xs text-red-400/80 leading-relaxed mt-0.5">
                            &quot;Mobile App Redesign&quot; is 85% likely to miss the Friday deadline based on current velocity.
                        </p>
                    </div>
                </div>

                {/* Suggestion */}
                <button className="w-full py-2 flex items-center justify-center gap-2 text-xs font-medium text-indigo-300 hover:text-indigo-200 bg-indigo-500/10 hover:bg-indigo-500/20 rounded-lg transition-colors border border-indigo-500/10">
                    View Optimization Plan <ArrowRight className="w-3 h-3" />
                </button>
            </div>
        </div>
    );
}
