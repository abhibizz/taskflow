"use client";

import {
    ResponsiveContainer,
    LineChart,
    Line,
    XAxis,
    YAxis,
    Tooltip,
    PieChart,
    Pie,
    Cell,
    CartesianGrid
} from "recharts";
import {
    Search,
    Plus,
    MoreHorizontal,
    TrendingUp,
    CheckCircle,
    AlertCircle,
    Clock,
    DollarSign,
    Zap
} from "lucide-react";

export default function OrgOverview() {

    const projectData = [
        { month: "Oct", achieved: 25, target: 10 },
        { month: "Nov", achieved: 35, target: 18 },
        { month: "Dec", achieved: 55, target: 28 },
        { month: "Jan", achieved: 45, target: 12 },
        { month: "Feb", achieved: 22, target: 30 },
        { month: "Mar", achieved: 55, target: 20 },
        { month: "Apr", achieved: 80, target: 50 }
    ];

    const skills = [
        { name: "UI Design", value: 32, color: "#e5e5e5" }, // Zinc-200
        { name: "Animation", value: 28, color: "#a3e635" }, // Lime-400
        { name: "Components", value: 25, color: "#818cf8" }, // Indigo-400
        { name: "Prototyping", value: 15, color: "#52525b" } // Zinc-600
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-500">

            {/* Top Bar */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        placeholder="Search for projects, tasks..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-zinc-900 border border-white/5 text-white focus:outline-none focus:border-indigo-500/50 transition-all placeholder:text-zinc-600"
                    />
                </div>

                <div className="flex gap-3 w-full md:w-auto">
                    <button className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black font-bold hover:bg-zinc-200 transition-colors">
                        <Plus className="w-4 h-4" /> Add Project
                    </button>
                </div>
            </div>

            {/* Top Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Project Deliveries Chart */}
                <div className="col-span-1 lg:col-span-2 bg-zinc-900/50 border border-white/5 p-6 rounded-2xl relative overflow-hidden group">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="font-bold text-white text-lg">Project Deliveries</h3>
                            <p className="text-zinc-500 text-sm">Performance vs Target</p>
                        </div>
                        <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                            <MoreHorizontal className="w-5 h-5 text-zinc-500" />
                        </button>
                    </div>

                    <div className="h-[280px] w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={projectData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                                <Tooltip
                                    contentStyle={{ backgroundColor: "#18181b", borderColor: "#27272a", borderRadius: "8px", color: "#fff" }}
                                    itemStyle={{ color: "#a1a1aa" }}
                                />
                                <CartesianGrid stroke="#27272a" strokeDasharray="3 3" vertical={false} />
                                <XAxis dataKey="month" stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <YAxis stroke="#52525b" fontSize={12} tickLine={false} axisLine={false} />
                                <Line
                                    type="monotone"
                                    dataKey="achieved"
                                    stroke="#818cf8"
                                    strokeWidth={3}
                                    dot={{ fill: "#818cf8", r: 4, strokeWidth: 0 }}
                                    activeDot={{ r: 6 }}
                                />
                                <Line
                                    type="monotone"
                                    dataKey="target"
                                    stroke="#3f3f46"
                                    strokeWidth={2}
                                    strokeDasharray="5 5"
                                    dot={false}
                                />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* My Tasks Timeline */}
                <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
                    <h3 className="font-bold text-white text-lg mb-6">My Tasks</h3>

                    <div className="space-y-4">
                        {[
                            { label: "Wireframe UI", progress: "100%", bg: "bg-indigo-500/10", text: "text-indigo-400", border: "border-indigo-500/20" },
                            { label: "UI Design", progress: "48%", bg: "bg-lime-500/10", text: "text-lime-400", border: "border-lime-500/20" },
                            { label: "Motion Design", progress: "75%", bg: "bg-zinc-800", text: "text-zinc-400", border: "border-white/5" },
                            { label: "App Design", progress: "Canceled", bg: "bg-red-500/10", text: "text-red-400", border: "border-red-500/20" },
                        ].map((task, i) => (
                            <div key={i} className={`flex items-center justify-between px-4 py-3 rounded-xl border ${task.bg} ${task.border} transition-transform hover:scale-[1.02] cursor-default`}>
                                <span className={`${task.text} font-medium text-sm`}>{task.label}</span>
                                <span className={`text-xs font-bold ${task.text} bg-white/5 px-2 py-1 rounded-md`}>
                                    {task.progress}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            {/* Bottom Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

                {/* Revenue/Income Stats */}
                <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl flex flex-col justify-between group hover:border-indigo-500/30 transition-colors">
                    <div className="flex justify-between items-start">
                        <div className="p-3 bg-zinc-800 rounded-xl group-hover:bg-indigo-500/20 group-hover:text-indigo-400 transition-colors">
                            <DollarSign className="w-6 h-6 text-zinc-400 group-hover:text-indigo-400" />
                        </div>
                        <span className="text-emerald-400 text-xs font-bold bg-emerald-500/10 px-2 py-1 rounded-full">+12.5%</span>
                    </div>
                    <div>
                        <p className="text-zinc-500 text-sm font-medium mb-1">Total Income</p>
                        <h2 className="text-3xl font-bold text-white">$528.9K</h2>
                    </div>
                </div>

                {/* Upgrade Card */}
                <div className="bg-gradient-to-br from-lime-400 to-lime-600 p-6 rounded-2xl text-black flex flex-col justify-between relative overflow-hidden">
                    <div className="relative z-10">
                        <div className="flex items-center gap-2 mb-2">
                            <Zap className="w-5 h-5 fill-current" />
                            <h3 className="font-bold">Premium Pro</h3>
                        </div>
                        <p className="text-xs font-medium opacity-80 mb-4 leading-relaxed">
                            Unlock advanced analytics and unlimited projects.
                        </p>
                        <button className="bg-black text-white text-xs font-bold px-4 py-2 rounded-lg w-fit hover:bg-zinc-800 transition-colors">
                            Upgrade Now
                        </button>
                    </div>
                    {/* Abstract Shapes */}
                    <div className="absolute -right-4 -bottom-8 w-24 h-24 bg-white/20 rounded-full blur-xl" />
                    <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full blur-lg" />
                </div>

                {/* Skills Donut Chart */}
                <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl flex flex-col items-center justify-center relative">
                    <h3 className="font-bold text-white text-sm mb-2 w-full text-left">Skills Success</h3>
                    <div className="w-[180px] h-[180px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={skills}
                                    innerRadius={55}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                    stroke="none"
                                >
                                    {skills.map((entry, index) => (
                                        <Cell key={index} fill={entry.color} />
                                    ))}
                                </Pie>
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center Text */}
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-bold text-white">92%</span>
                            <span className="text-[10px] text-zinc-500 uppercase tracking-widest">Growth</span>
                        </div>
                    </div>
                </div>

                {/* Team Control */}
                <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="font-bold text-white text-sm">Team Control</h3>
                        <button className="text-indigo-400 text-xs hover:underline">View All</button>
                    </div>

                    <div className="space-y-4">
                        {[
                            { name: "Petrick Eyee", tasks: "1 Task", bg: "bg-blue-500" },
                            { name: "Cody Fisher", tasks: "5 Tasks", bg: "bg-purple-500" },
                            { name: "Robert Fox", tasks: "3 Tasks", bg: "bg-orange-500" },
                        ].map((member, i) => (
                            <div key={i} className="flex items-center justify-between group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className={`w-8 h-8 rounded-full ${member.bg} flex items-center justify-center text-[10px] font-bold text-white ring-2 ring-black group-hover:ring-indigo-500/50 transition-all`}>
                                        {member.name.charAt(0)}
                                    </div>
                                    <span className="text-zinc-300 text-sm font-medium group-hover:text-white transition-colors">{member.name}</span>
                                </div>
                                <span className="text-xs text-zinc-500 bg-white/5 px-2 py-1 rounded-md">{member.tasks}</span>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    );
}
