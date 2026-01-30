"use client";

import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from "recharts";

const DATA = [
    { day: "Mon", val: 30 },
    { day: "Tue", val: 45 },
    { day: "Wed", val: 35 },
    { day: "Thu", val: 60 },
    { day: "Fri", val: 50 },
    { day: "Sat", val: 75 },
    { day: "Sun", val: 65 },
];

export default function ProductivityChart() {
    return (
        <div className="rounded-3xl bg-zinc-900 border border-white/5 p-6 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/5 blur-3xl rounded-full pointer-events-none"></div>

            <div className="flex justify-between items-start mb-6 relative z-10">
                <div>
                    <h3 className="font-bold text-white text-lg flex items-center gap-2">
                        Productivity
                    </h3>
                    <div className="mt-2">
                        <span className="text-4xl font-bold text-white">33<span className="text-base font-normal text-zinc-500">%</span></span>
                        <p className="text-xs text-zinc-500 mt-1">Tasks Completed</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                    <span className="w-2 h-2 rounded-full bg-zinc-700"></span>
                </div>
            </div>

            <div className="h-40 w-full relative z-10">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={DATA}>
                        <defs>
                            <linearGradient id="colorVal" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="#a855f7" stopOpacity={0.3} />
                                <stop offset="95%" stopColor="#a855f7" stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Tooltip
                            contentStyle={{ backgroundColor: "#09090b", borderColor: "#27272a", borderRadius: "8px" }}
                            itemStyle={{ color: "#fff" }}
                            cursor={{ stroke: "#a855f7", strokeWidth: 1, strokeDasharray: "4 4" }}
                        />
                        <Area
                            type="monotone"
                            dataKey="val"
                            stroke="#a855f7"
                            strokeWidth={3}
                            fillOpacity={1}
                            fill="url(#colorVal)"
                        />
                        <XAxis
                            dataKey="day"
                            axisLine={false}
                            tickLine={false}
                            tick={{ fill: "#52525b", fontSize: 10 }}
                            dy={10}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
}
