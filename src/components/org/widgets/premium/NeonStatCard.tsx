"use client";

import { Users, FileCheck, FolderOpen, AlertOctagon } from "lucide-react";

interface NeonStatCardProps {
    label: string;
    value: string;
    subValue?: string;
    icon: any;
    color: "blue" | "purple" | "teal" | "orange";
}

export default function NeonStatCard({ label, value, subValue, icon: Icon, color }: NeonStatCardProps) {

    const colors = {
        blue: "from-blue-500/10 to-transparent border-blue-500/20 text-blue-400 group-hover:border-blue-500/40",
        purple: "from-purple-500/10 to-transparent border-purple-500/20 text-purple-400 group-hover:border-purple-500/40",
        teal: "from-teal-500/10 to-transparent border-teal-500/20 text-teal-400 group-hover:border-teal-500/40",
        orange: "from-orange-500/10 to-transparent border-orange-500/20 text-orange-400 group-hover:border-orange-500/40",
    };

    const gradient = colors[color];

    return (
        <div className={`relative overflow-hidden rounded-2xl bg-zinc-900 border ${gradient.split(" ")[2]} p-6 group transition-all duration-500 hover:shadow-lg hover:shadow-${color}-500/10`}>
            {/* Background Glow */}
            <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${gradient.split(" ")[0]} opacity-50 blur-2xl rounded-full -mr-10 -mt-10 pointer-events-none`}></div>

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-lg bg-black/40 border border-white/5 ${gradient.split(" ")[3]}`}>
                        <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-zinc-400 text-sm font-medium">{label}</span>
                </div>

                <div className="space-y-1">
                    <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
                    {subValue && <div className="text-xs text-zinc-500 font-medium">{subValue}</div>}
                </div>
            </div>
        </div>
    );
}
