"use client";

import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from "recharts";
import { Download, Calendar, TrendingUp } from "lucide-react";

const PERFORMANCE_DATA = [
    { name: 'Mon', completed: 24, assigned: 30 },
    { name: 'Tue', completed: 18, assigned: 25 },
    { name: 'Wed', completed: 32, assigned: 35 },
    { name: 'Thu', completed: 28, assigned: 32 },
    { name: 'Fri', completed: 35, assigned: 35 },
    { name: 'Sat', completed: 10, assigned: 12 },
    { name: 'Sun', completed: 5, assigned: 5 },
];

const CATEGORY_DATA = [
    { name: 'Development', value: 45 },
    { name: 'Design', value: 25 },
    { name: 'Marketing', value: 20 },
    { name: 'Admin', value: 10 },
];

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444'];

export default function ManagerReportsPage() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Team Analytics</h1>
                    <p className="text-zinc-400">Deep dive into productivity and efficiency metrics.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 transition-colors border border-white/5">
                        <Calendar className="w-4 h-4" /> Last 7 Days
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors">
                        <Download className="w-4 h-4" /> Export PDF
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Productivity Trend */}
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <TrendingUp className="w-5 h-5 text-emerald-500" /> Output Trends
                    </h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={PERFORMANCE_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorCompleted" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <XAxis dataKey="name" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px" }}
                                    itemStyle={{ color: "#fff" }}
                                />
                                <Area type="monotone" dataKey="completed" stroke="#6366f1" fillOpacity={1} fill="url(#colorCompleted)" name="Completed Tasks" />
                                <Area type="monotone" dataKey="assigned" stroke="#52525b" fill="transparent" strokeDasharray="3 3" name="Assigned" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Task Distribution */}
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <h3 className="text-lg font-bold text-white mb-6">Effort Distribution</h3>
                    <div className="h-[300px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={CATEGORY_DATA}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={80}
                                    outerRadius={110}
                                    fill="#8884d8"
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {CATEGORY_DATA.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#fff" }} />
                                <Legend verticalAlign="bottom" height={36} iconType="circle" />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Detailed Table */}
            <div className="rounded-xl bg-zinc-900 border border-white/5 overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="font-bold text-white">Member Performance Report</h3>
                </div>
                <table className="w-full text-left text-sm">
                    <thead className="bg-white/5 text-zinc-400">
                        <tr>
                            <th className="px-6 py-3 font-medium">Member</th>
                            <th className="px-6 py-3 font-medium">Role</th>
                            <th className="px-6 py-3 font-medium text-right">Completion Rate</th>
                            <th className="px-6 py-3 font-medium text-right">Avg Time/Task</th>
                            <th className="px-6 py-3 font-medium text-right">Impact Score</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { name: "John Doe", role: "Frontend Dev", rate: "92%", time: "2h 15m", score: 9.2 },
                            { name: "Sarah Smith", role: "Product Designer", rate: "88%", time: "4h 30m", score: 8.8 },
                            { name: "Mike Johnson", role: "Backend Dev", rate: "95%", time: "1h 45m", score: 9.5 },
                        ].map((row, i) => (
                            <tr key={i} className="hover:bg-white/5 text-zinc-300">
                                <td className="px-6 py-4 font-medium text-white">{row.name}</td>
                                <td className="px-6 py-4">{row.role}</td>
                                <td className="px-6 py-4 text-right">{row.rate}</td>
                                <td className="px-6 py-4 text-right">{row.time}</td>
                                <td className="px-6 py-4 text-right text-emerald-400 font-bold">{row.score}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
