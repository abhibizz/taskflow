import {
    Clock,
    CheckCircle,
    AlertTriangle,
    Users,
    Briefcase,
    Zap,
    TrendingUp,
    MoreHorizontal,
    Activity
} from "lucide-react";
import { getOpsStats } from "@/actions/organization";

export default async function OpsDashboard() {
    const stats = await getOpsStats();
    // Using default mock data structure if stats fail, but getOpsStats returns struct
    const data = stats;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header / Operations Center Title */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Operations Center</h1>
                    <p className="text-zinc-400">Live monitoring of your organization&apos;s heartbeat.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 text-white border border-white/5 hover:bg-zinc-700 transition-colors">
                        <Users className="w-4 h-4" /> Manage Staff
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
                        <Zap className="w-4 h-4" /> Create Task
                    </button>
                </div>
            </div>

            {/* Premium Glassmorphism KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {[
                    { label: "Active Staff", value: data.activeStaff.value, sub: data.activeStaff.subValue, icon: Users, color: "text-indigo-400", bg: "bg-indigo-500/10", border: "border-indigo-500/20" },
                    { label: "Pending Approvals", value: data.pendingApprovals.value, sub: data.pendingApprovals.subValue, icon: CheckCircle, color: "text-emerald-400", bg: "bg-emerald-500/10", border: "border-emerald-500/20" },
                    { label: "Active Projects", value: data.activeProjects.value, sub: data.activeProjects.subValue, icon: Briefcase, color: "text-purple-400", bg: "bg-purple-500/10", border: "border-purple-500/20" },
                    { label: "Late Deliverables", value: data.lateDeliverables.value, sub: data.lateDeliverables.subValue, icon: AlertTriangle, color: "text-amber-400", bg: "bg-amber-500/10", border: "border-amber-500/20" }
                ].map((stat, i) => (
                    <div key={i} className={`p-6 rounded-2xl bg-zinc-900/50 backdrop-blur-sm border ${stat.border} hover:border-opacity-50 transition-all hover:shadow-2xl hover:shadow-${stat.color.split('-')[1]}-500/10 group`}>
                        <div className="flex justify-between items-start mb-4">
                            <div className={`p-3 rounded-lg ${stat.bg} ${stat.color}`}>
                                <stat.icon className="w-6 h-6" />
                            </div>
                            <span className="text-xs font-bold text-zinc-500 bg-white/5 px-2 py-1 rounded">+2.5%</span>
                        </div>
                        <div className="text-4xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-zinc-400 transition-all">
                            {stat.value}
                        </div>
                        <div className="text-sm text-zinc-400 font-medium">{stat.sub}</div>
                    </div>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Live Team Activity Panel */}
                <div className="lg:col-span-2 rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden shadow-sm">
                    <div className="px-6 py-5 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <Activity className="w-5 h-5 text-indigo-400" />
                            Live Operations
                            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse ml-2" />
                        </h3>
                        <div className="flex gap-2">
                            <span className="text-xs font-medium text-zinc-500 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Online</span>
                            <span className="text-xs font-medium text-zinc-500 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-amber-500" /> Busy</span>
                            <span className="text-xs font-medium text-zinc-500 flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-zinc-500" /> Offline</span>
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 text-zinc-400 uppercase text-xs tracking-wider">
                                <tr>
                                    <th className="px-6 py-4 font-semibold">Staff Member</th>
                                    <th className="px-6 py-4 font-semibold">Live Status</th>
                                    <th className="px-6 py-4 font-semibold">Current Task</th>
                                    <th className="px-6 py-4 font-semibold text-right">Time Spent</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {[
                                    { name: "Alice Chen", role: "Sr. dev", status: "Online", task: "Frontend API Integration", time: "2h 45m" },
                                    { name: "Bob Jones", role: "Product", status: "In Meeting", task: "Sprint Planning", time: "45m" },
                                    { name: "Charlie Day", role: "Designer", status: "Offline", task: "-", time: "-" },
                                    { name: "Diana Prince", role: "Manager", status: "Online", task: "Code Review", time: "1h 20m" },
                                    { name: "Evan Smith", role: "QA", status: "Online", task: "E2E Testing", time: "30m" },
                                ].map((member, i) => (
                                    <tr key={i} className="group hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-9 h-9 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400 border border-white/5">
                                                    {member.name.charAt(0)}
                                                </div>
                                                <div>
                                                    <div className="font-bold text-white group-hover:text-indigo-400 transition-colors">{member.name}</div>
                                                    <div className="text-xs text-zinc-500">{member.role}</div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold border ${member.status === "Online" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20" :
                                                member.status === "Offline" ? "bg-zinc-800 text-zinc-400 border-zinc-700" :
                                                    "bg-amber-500/10 text-amber-400 border-amber-500/20"
                                                }`}>
                                                <div className={`w-1.5 h-1.5 rounded-full ${member.status === "Online" ? "bg-emerald-500" :
                                                    member.status === "Offline" ? "bg-zinc-500" : "bg-amber-500"
                                                    }`} />
                                                {member.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-zinc-300 font-medium">{member.task}</td>
                                        <td className="px-6 py-4 text-right font-mono text-zinc-400">{member.time}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Right Column: Approvals & Tasks */}
                <div className="space-y-6">
                    {/* Approvals Widget */}
                    <div className="rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden">
                        <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <CheckCircle className="w-4 h-4 text-emerald-400" /> Pending Review
                            </h3>
                            <span className="text-xs font-bold bg-emerald-500 text-black px-2 py-0.5 rounded-full">3</span>
                        </div>
                        <div className="p-4 space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="p-3 rounded-xl bg-black/40 border border-white/5 hover:border-indigo-500/30 transition-all group">
                                    <div className="flex justify-between items-start mb-2">
                                        <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider bg-white/5 px-1.5 py-0.5 rounded">Design</span>
                                        <span className="text-[10px] text-zinc-500">2h ago</span>
                                    </div>
                                    <h4 className="text-sm font-bold text-white mb-1 group-hover:text-indigo-400 transition-colors">Homepage Hero V2</h4>
                                    <div className="flex gap-2 mt-3">
                                        <button className="flex-1 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 text-xs font-bold hover:bg-emerald-500 hover:text-white transition-all">Approve</button>
                                        <button className="flex-1 py-1.5 rounded-lg bg-zinc-800 text-zinc-400 text-xs font-bold hover:bg-zinc-700 hover:text-white transition-all">Reject</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Task Oversight Widget */}
                    <div className="rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden">
                        <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center bg-white/[0.02]">
                            <h3 className="font-bold text-white flex items-center gap-2">
                                <TrendingUp className="w-4 h-4 text-purple-400" /> Task Oversight
                            </h3>
                            <button className="text-zinc-500 hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
                        </div>
                        <div className="p-4 space-y-4">
                            {[
                                { title: "Mobile App Redesign", progress: 75, color: "bg-purple-500" },
                                { title: "Q3 Marketing Audit", progress: 40, color: "bg-blue-500" },
                                { title: "Backend Migration", progress: 90, color: "bg-emerald-500" },
                            ].map((task, i) => (
                                <div key={i}>
                                    <div className="flex justify-between text-xs font-medium text-zinc-400 mb-1.5">
                                        <span>{task.title}</span>
                                        <span className="text-white">{task.progress}%</span>
                                    </div>
                                    <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${task.color}`} style={{ width: `${task.progress}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
