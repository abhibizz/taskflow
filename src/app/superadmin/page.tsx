"use client";

import { Users, Building2, DollarSign, Activity, ArrowUpRight, ArrowDownRight, TrendingUp, BarChart2, PieChart } from "lucide-react";
import DashboardInteractive from "@/components/superadmin/DashboardInteractive";
import HeaderActions from "@/components/superadmin/HeaderActions";

export default function SuperAdminOverview() {
    // Mock Data mimicking server response
    const stats = {
        totalMRR: "1,240,500",
        totalOrgs: "4,820",
        totalUsers: "152,000",
        activeSubs: "3,950"
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Platform Command</h1>
                    <p className="text-zinc-400">Global control center for TaskFlow SaaS.</p>
                </div>
                <HeaderActions />
            </div>

            {/* Premium KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <KPICard title="Global MRR" value={`$${stats.totalMRR}`} change="+12.5% MoM" icon={DollarSign} trend="up" color="indigo" />
                <KPICard title="Total Organizations" value={stats.totalOrgs} change="+3.2% MoM" icon={Building2} trend="up" color="blue" />
                <KPICard title="Active Users" value={stats.totalUsers} change="+8.1% MoM" icon={Users} trend="up" color="emerald" />
                <KPICard title="Churn Rate" value="1.2%" change="-0.4% MoM" icon={Activity} trend="down" color="rose" inverse />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Interactive Chart Area */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <TrendingUp className="w-5 h-5 text-indigo-400" /> Revenue Growth
                            </h3>
                            <p className="text-sm text-zinc-500">Net Dollar Retention vs New ARR</p>
                        </div>
                        <select className="bg-black/20 border border-white/10 rounded-lg text-xs text-white px-3 py-1 outline-none">
                            <option>Last 30 Days</option>
                            <option>Last Quarter</option>
                        </select>
                    </div>
                    {/* Reusing the Interactive Chart Component */}
                    <div className="h-[300px] w-full">
                        <DashboardInteractive />
                    </div>
                </div>

                {/* Secondary Metrics */}
                <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
                        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                            <PieChart className="w-5 h-5 text-purple-400" /> Plan Distribution
                        </h3>
                        <div className="space-y-4">
                            <DistributionItem label="Enterprise" percentage={45} color="bg-purple-500" value="$520k" />
                            <DistributionItem label="Pro Team" percentage={35} color="bg-indigo-500" value="$450k" />
                            <DistributionItem label="Starter" percentage={20} color="bg-blue-500" value="$270k" />
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/50 to-zinc-900 border border-indigo-500/20">
                        <h3 className="text-lg font-bold text-white mb-2">Expansion Alert</h3>
                        <p className="text-sm text-zinc-300 mb-4">3 Organizations reached 90% license utilization. Potential upgrade opportunity.</p>
                        <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-600/20 transition-all">
                            View Leads
                        </button>
                    </div>
                </div>
            </div>

            {/* Global Recent Activity Table */}
            <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                <div className="flex items-center justify-between mb-6">
                    <h3 className="font-bold text-lg text-white">Live Platform Activity</h3>
                    <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View Full Audit Log</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                            <tr>
                                <th className="px-6 py-3 rounded-l-lg">Organization</th>
                                <th className="px-6 py-3">Plan</th>
                                <th className="px-6 py-3">Users</th>
                                <th className="px-6 py-3">Status</th>
                                <th className="px-6 py-3 rounded-r-lg">Event</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            <TableRow name="Acme Corp" plan="Enterprise" users={142} status="Active" date="New User Added" />
                            <TableRow name="Stark Industries" plan="Pro" users={12} status="Trial" date="Upgrade to Pro" />
                            <TableRow name="Wayne Enterprises" plan="Enterprise" users={850} status="Active" date="API Key Generated" />
                            <TableRow name="Cyberdyne" plan="Starter" users={3} status="Pending" date="Signup Completed" />
                            <TableRow name="Massive Dynamic" plan="Pro" users={45} status="Active" date="Subscription Renewed" />
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function KPICard({ title, value, change, icon: Icon, trend, color, inverse }: any) {
    const isPositive = trend === 'up';
    const isGood = inverse ? !isPositive : isPositive;

    return (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 hover:border-indigo-500/30 transition-all shadow-lg group relative overflow-hidden">
            <div className={`absolute top-0 right-0 w-24 h-24 bg-${color}-500/10 blur-3xl rounded-full -mr-12 -mt-12 group-hover:bg-${color}-500/20 transition-all`} />

            <div className="flex justify-between items-start mb-4 relative">
                <div className={`p-3 rounded-xl bg-gradient-to-br from-zinc-800 to-zinc-900 text-${color}-400 border border-white/5 shadow-inner`}>
                    <Icon className="w-5 h-5" />
                </div>
                <span className={`flex items-center text-xs font-bold ${isGood ? 'text-emerald-500 bg-emerald-500/10' : 'text-rose-500 bg-rose-500/10'} px-2.5 py-1 rounded-full border border-white/5`}>
                    {isPositive ? <ArrowUpRight className="w-3 h-3 mr-1" /> : <ArrowDownRight className="w-3 h-3 mr-1" />}
                    {change}
                </span>
            </div>
            <h3 className="text-zinc-500 text-sm font-medium mb-1">{title}</h3>
            <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        </div>
    );
}

function DistributionItem({ label, percentage, color, value }: any) {
    return (
        <div>
            <div className="flex justify-between text-xs mb-1">
                <span className="text-zinc-300 font-medium">{label}</span>
                <span className="text-zinc-500">{value} ({percentage}%)</span>
            </div>
            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full ${color}`} style={{ width: `${percentage}%` }}></div>
            </div>
        </div>
    );
}

function TableRow({ name, plan, users, status, date }: any) {
    return (
        <tr className="hover:bg-white/5 transition-colors group">
            <td className="px-6 py-4 font-bold text-white group-hover:text-indigo-400 transition-colors">{name}</td>
            <td className="px-6 py-4">
                <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${plan === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' : plan === 'Pro' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' : 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'}`}>
                    {plan}
                </span>
            </td>
            <td className="px-6 py-4 text-zinc-400">{users}</td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${status === 'Active' ? 'bg-emerald-500 shadow-[0_0_8px_rgba(16,185,129,0.5)]' : 'bg-amber-500'}`} />
                    <span className="text-xs text-zinc-300">{status}</span>
                </div>
            </td>
            <td className="px-6 py-4 text-zinc-500 text-xs font-mono">{date}</td>
        </tr>
    );
}
