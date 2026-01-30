"use client";

import { CheckCircle, Clock, AlertCircle, Calendar } from "lucide-react";

const STATS = [
    { label: "Priority Task", count: "23", total: "34", color: "from-lime-400/20 to-emerald-400/20", iconColor: "text-emerald-400", iconBg: "bg-emerald-400/20", icon: CheckCircle },
    { label: "Upcoming Task", count: "3", total: "34", color: "from-sky-400/20 to-blue-400/20", iconColor: "text-blue-400", iconBg: "bg-blue-400/20", icon: Calendar },
    { label: "Overdue Task", count: "10", total: "34", color: "from-violet-400/20 to-purple-400/20", iconColor: "text-purple-400", iconBg: "bg-purple-400/20", icon: AlertCircle },
    { label: "Pending Task", count: "2", total: "34", color: "from-orange-400/20 to-amber-400/20", iconColor: "text-orange-400", iconBg: "bg-orange-400/20", icon: Clock },
];

export default function StatCards() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {STATS.map((stat, i) => (
                <div key={i} className={`p-5 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/5`}>
                    <div className={`w-10 h-10 rounded-full ${stat.iconBg} flex items-center justify-center mb-4`}>
                        <stat.icon className={`w-5 h-5 ${stat.iconColor}`} />
                    </div>
                    <div>
                        <div className="text-zinc-400 text-sm font-medium mb-1">{stat.label}</div>
                        <div className="text-2xl font-bold text-white">
                            {stat.count}<span className="text-sm font-normal text-zinc-500">/{stat.total} Task</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
