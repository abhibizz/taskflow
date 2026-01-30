"use client";

import ProductivityChart from "@/components/org/widgets/premium/ProductivityChart";
import { BarChart3, TrendingUp, PieChart, Download } from "lucide-react";

export default function OwnerReports() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Executive Reports</h1>
                    <p className="text-zinc-400">Deep dive into organization performance and analytics.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 text-white font-medium border border-white/5 hover:bg-zinc-700 transition-colors">
                    <Download className="w-4 h-4" /> Export PDF
                </button>
            </div>

            {/* Productivity Section */}
            <div className="space-y-4">
                <h2 className="text-xl font-semibold text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5 text-emerald-400" /> Productivity Analysis
                </h2>
                <ProductivityChart />
            </div>

            {/* Advanced Metrics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Work Distribution Mock */}
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <PieChart className="w-4 h-4 text-indigo-400" /> Work Distribution
                        </h3>
                    </div>
                    <div className="h-64 flex items-center justify-center relative">
                        {/* CSS-only donut chart mock */}
                        <div className="w-40 h-40 rounded-full border-8 border-zinc-800 border-t-indigo-500 border-r-purple-500 border-b-teal-500 rotate-45" />
                        <div className="absolute inset-0 flex items-center justify-center flex-col">
                            <span className="text-2xl font-bold text-white">458</span>
                            <span className="text-xs text-zinc-500">Tasks</span>
                        </div>
                    </div>
                    <div className="flex justify-center gap-6 mt-6">
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <div className="w-2 h-2 rounded-full bg-indigo-500" /> Engineering
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <div className="w-2 h-2 rounded-full bg-purple-500" /> Design
                        </div>
                        <div className="flex items-center gap-2 text-xs text-zinc-400">
                            <div className="w-2 h-2 rounded-full bg-teal-500" /> Marketing
                        </div>
                    </div>
                </div>

                {/* Revenue/Budget Mock */}
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <BarChart3 className="w-4 h-4 text-blue-400" /> Budget Utilization
                        </h3>
                    </div>
                    <div className="space-y-6">
                        {[
                            { label: "Q1 2024", val: 85, color: "bg-blue-500" },
                            { label: "Q2 2024", val: 60, color: "bg-blue-400" },
                            { label: "Q3 2024", val: 92, color: "bg-indigo-500" },
                            { label: "Q4 2024 (Proj)", val: 45, color: "bg-zinc-700" },
                        ].map((item, i) => (
                            <div key={i}>
                                <div className="flex justify-between text-xs text-zinc-400 mb-2">
                                    <span>{item.label}</span>
                                    <span>{item.val}%</span>
                                </div>
                                <div className="h-3 bg-zinc-800 rounded-full overflow-hidden">
                                    <div className={`h-full rounded-full ${item.color}`} style={{ width: `${item.val}%` }} />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
