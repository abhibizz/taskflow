"use client";

import { LayoutTemplate, Search, Rocket, ChevronRight } from "lucide-react";

const PROJECTS = [
    { name: "Website Redesign", sub: "Submitted by Charlie Day", progress: 75, color: "from-indigo-500 to-purple-500", icon: LayoutTemplate },
    { name: "SEO Campaign", sub: "Submitted by Charlie Day", progress: 90, color: "from-purple-500 to-pink-500", icon: Search },
    { name: "Mobile App Launch", sub: "Submitted by Mobbin", progress: 50, color: "from-emerald-500 to-teal-500", icon: Rocket },
];

export default function NeonProjectCards() {
    return (
        <div className="rounded-3xl bg-zinc-900 border border-white/5 p-6 h-full">
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-white text-lg">Projects</h3>
                <span className="text-xs text-zinc-500">Due 28 days <ChevronRight className="w-3 h-3 inline" /></span>
            </div>

            <div className="space-y-6">
                {PROJECTS.map((p, i) => (
                    <div key={i} className="group">
                        <div className="flex items-center gap-4 mb-3">
                            <div className="p-2 rounded-lg bg-white/5 text-zinc-400 group-hover:text-white transition-colors border border-white/5">
                                <p.icon className="w-5 h-5" />
                            </div>
                            <div>
                                <h4 className="font-bold text-zinc-200 text-sm">{p.name}</h4>
                                <p className="text-[10px] text-zinc-500">{p.sub}</p>
                            </div>
                            <div className="ml-auto text-xs font-bold text-zinc-600 group-hover:text-zinc-400 transition-colors">
                                {p.progress}%
                            </div>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-1.5 w-full bg-black/40 rounded-full overflow-hidden">
                            <div
                                className={`h-full rounded-full bg-gradient-to-r ${p.color}`}
                                style={{ width: `${p.progress}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
