"use client";

import { BarChart, Activity, Layers } from "lucide-react";

export default function ProjectAnalytics() {
    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Progress Chart Placeholder */}
            <div className="lg:col-span-2 p-6 rounded-xl bg-zinc-900 border border-white/5">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-white flex items-center gap-2">
                        <BarChart className="w-5 h-5 text-indigo-400" /> Project Velocity
                    </h3>
                    <select className="bg-black/50 border border-white/10 rounded-lg text-xs text-zinc-400 px-2 py-1">
                        <option>Last 30 Days</option>
                        <option>Last Quarter</option>
                    </select>
                </div>
                <div className="h-64 flex items-end justify-between gap-2 px-2">
                    {[65, 40, 75, 55, 80, 95, 30, 60, 85, 50, 70, 90].map((h, i) => (
                        <div key={i} className="w-full bg-zinc-800 rounded-t-sm relative group overflow-hidden">
                            <div
                                className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-indigo-900 to-indigo-500 transition-all duration-500 group-hover:opacity-100 opacity-80"
                                style={{ height: `${h}%` }}
                            />
                        </div>
                    ))}
                </div>
                <div className="flex justify-between mt-4 text-xs text-zinc-500">
                    <span>Week 1</span>
                    <span>Week 4</span>
                    <span>Week 8</span>
                    <span>Week 12</span>
                </div>
            </div>

            {/* Resource / Budget */}
            <div className="space-y-6">
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                        <Activity className="w-5 h-5 text-teal-400" />
                        <h3 className="font-bold text-white">Resource Load</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { team: "Design", load: 92, color: "bg-purple-500" },
                            { team: "Development", load: 78, color: "bg-blue-500" },
                            { team: "Marketing", load: 45, color: "bg-orange-500" },
                            { team: "QA", load: 60, color: "bg-teal-500" }
                        ].map((t, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-xs text-zinc-400 mb-1">
                                    <span>{t.team}</span>
                                    <span>{t.load}%</span>
                                </div>
                                <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                                    <div className={`h-full ${t.color}`} style={{ width: `${t.load}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="flex items-center gap-3 mb-4">
                        <Layers className="w-5 h-5 text-pink-400" />
                        <h3 className="font-bold text-white">Risk Analysis</h3>
                    </div>
                    <div className="flex items-center justify-center p-4">
                        <div className="relative w-32 h-32 rounded-full border-8 border-zinc-800 flex items-center justify-center">
                            <div className="text-center">
                                <div className="text-2xl font-bold text-white">Low</div>
                                <div className="text-xs text-zinc-500">Risk Level</div>
                            </div>
                            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="46" fill="none" stroke="#10b981" strokeWidth="8" strokeDasharray="289" strokeDashoffset="200" strokeLinecap="round" />
                            </svg>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
