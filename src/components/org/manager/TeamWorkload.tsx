"use client";

import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    Cell
} from "recharts";
import { User, Clock, CheckCircle } from "lucide-react";

export default function TeamWorkload() {
    const data = [
        { name: "John", tasks: 12, completed: 8, capacity: 80 },
        { name: "Sarah", tasks: 18, completed: 5, capacity: 95 },
        { name: "Mike", tasks: 8, completed: 7, capacity: 60 },
        { name: "Anna", tasks: 15, completed: 12, capacity: 85 },
        { name: "David", tasks: 10, completed: 4, capacity: 70 },
    ];

    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Workload Chart */}
                <div className="lg:col-span-2 bg-zinc-900 border border-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-white mb-6">Current Sprint Workload</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <XAxis dataKey="name" stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#71717a" fontSize={12} tickLine={false} axisLine={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#fff" }}
                                    cursor={{ fill: "#27272a", opacity: 0.4 }}
                                />
                                <Bar dataKey="tasks" fill="#4f46e5" radius={[4, 4, 0, 0]} name="Assigned Tasks" />
                                <Bar dataKey="completed" fill="#10b981" radius={[4, 4, 0, 0]} name="Completed" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Team Status */}
                <div className="bg-zinc-900 border border-white/5 p-6 rounded-xl">
                    <h3 className="text-lg font-bold text-white mb-4">Member Efficiency</h3>
                    <div className="space-y-4">
                        {data.map((member, i) => (
                            <div key={i} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                        {member.name.charAt(0)}
                                    </div>
                                    <div>
                                        <div className="text-sm font-medium text-white">{member.name}</div>
                                        <div className="text-xs text-zinc-500">{member.tasks} tasks assigned</div>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end">
                                    <span className={`text-sm font-bold ${member.capacity > 90 ? 'text-red-400' : member.capacity > 75 ? 'text-orange-400' : 'text-emerald-400'}`}>
                                        {member.capacity}%
                                    </span>
                                    <span className="text-[10px] text-zinc-600 uppercase">Load</span>
                                </div>
                            </div>
                        ))}
                    </div>
                    <button className="w-full mt-6 py-2 rounded-lg bg-white/5 text-sm font-medium text-zinc-400 hover:text-white hover:bg-white/10 transition-colors">
                        View Detailed Report
                    </button>
                </div>
            </div>
        </div>
    );
}
