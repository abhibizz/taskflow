"use client";

import { Folder, Zap, AlertTriangle, CheckCircle, PieChart } from "lucide-react";

export default function ProjectKPICards({ kpis }: { kpis: any }) {
    if (!kpis) return null;

    const stats = [
        { label: "Total Projects", value: kpis.total, icon: Folder, color: "text-blue-400", bg: "bg-blue-400/10" },
        { label: "Active", value: kpis.active, icon: Zap, color: "text-purple-400", bg: "bg-purple-400/10" },
        { label: "Completed", value: kpis.completed, icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-400/10" },
        { label: "Delayed", value: kpis.delayed, icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-400/10" },
        { label: "Budget Usage", value: `${kpis.budgetUsage}%`, icon: PieChart, color: "text-teal-400", bg: "bg-teal-400/10" }
    ];

    return (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            {stats.map((stat, i) => (
                <div key={i} className="p-4 rounded-xl bg-zinc-900 border border-white/5 flex flex-col items-start hover:border-white/10 transition-colors">
                    <div className={`p-2 rounded-lg mb-3 ${stat.bg}`}>
                        <stat.icon className={`w-5 h-5 ${stat.color}`} />
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-zinc-500 font-medium uppercase tracking-wider">{stat.label}</div>
                </div>
            ))}
        </div>
    );
}
