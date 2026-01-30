import { Building2, Users, DollarSign, TrendingUp, ArrowUpRight, Headphones, AlertCircle, Zap } from "lucide-react";



export default async function WhiteLabelOverview() {
    // Mock data
    const stats = {
        totalOrgs: 128,
        activeUsers: 6235,
        monthlyRevenue: 58420,
        growth: "14.7%",
        churnRate: "2.5%",
        partnerEarnings: 24370,
        earningsGrowth: "12.5%"
    };

    const recentOrgs = [
        { name: "Acme Corp", users: 142, plan: "Pro Plan", status: "Active", mrr: 2400, growth: "+12%", admins: 5, usage: 68 },
        { name: "BetaTech", users: 28, plan: "Basic Plan", status: "Trial", mrr: 890, growth: "+8%", admins: 3, usage: 42 },
        { name: "Global Solutions", users: 89, plan: "Enterprise", status: "Suspended", mrr: 1200, growth: "-", admins: 4, usage: 15 },
        { name: "Innovate LLC", users: 52, plan: "Premium Plan", status: "Active", mrr: 1800, growth: "+22%", admins: 6, usage: 85 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Header */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Partner Overview</h1>
                <p className="text-slate-400">Your white label business snapshot and key metrics.</p>
            </div>

            {/* KPI Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
                <KPICard
                    title="Client Organizations"
                    value={stats.totalOrgs}
                    icon={Building2}
                    gradient="from-purple-600 to-indigo-600"
                />
                <KPICard
                    title="Active Users"
                    value={stats.activeUsers.toLocaleString()}
                    icon={Users}
                    gradient="from-cyan-600 to-teal-600"
                />
                <KPICard
                    title="Monthly Recurring Revenue"
                    value={`$${stats.monthlyRevenue.toLocaleString()}`}
                    icon={DollarSign}
                    gradient="from-teal-600 to-emerald-600"
                />
                <KPICard
                    title="Client Growth Rate"
                    value={stats.growth}
                    icon={TrendingUp}
                    gradient="from-emerald-600 to-green-600"
                />
                <KPICard
                    title="Churn Rate"
                    value={stats.churnRate}
                    icon={AlertCircle}
                    gradient="from-purple-600 to-pink-600"
                />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Revenue Growth Chart */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-purple-500/10">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h3 className="text-lg font-bold text-white">Revenue Growth</h3>
                            <div className="flex items-baseline gap-2 mt-1">
                                <span className="text-2xl font-bold text-white">${stats.monthlyRevenue.toLocaleString()}</span>
                                <span className="text-sm text-emerald-400 font-bold flex items-center gap-1">
                                    <TrendingUp className="w-3 h-3" />
                                    8.4%
                                </span>
                                <span className="text-xs text-slate-500">This Month</span>
                            </div>
                        </div>
                        <select className="bg-slate-800/50 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-purple-500/50 backdrop-blur">
                            <option>2022 - 2023</option>
                            <option>Last 12 Months</option>
                            <option>Last 6 Months</option>
                        </select>
                    </div>
                    <div className="h-64 flex items-end justify-between gap-1">
                        {[45, 48, 52, 55, 58, 62, 65, 70, 75, 80, 85, 92].map((height, i) => (
                            <div key={i} className="flex-1 flex flex-col justify-end group relative">
                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800/90 backdrop-blur px-2 py-1 rounded text-xs text-white whitespace-nowrap">
                                    ${(height * 600).toLocaleString()}
                                </div>
                                <div
                                    className="bg-gradient-to-t from-purple-600 via-purple-500 to-cyan-500 rounded-t-lg transition-all hover:opacity-80 cursor-pointer relative overflow-hidden"
                                    style={{ height: `${height}%` }}
                                >
                                    <div className="absolute inset-0 bg-gradient-to-t from-transparent to-white/20" />
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-slate-500">
                        <span>2022</span>
                        <span>Jan</span>
                        <span>Feb</span>
                        <span>May</span>
                        <span>Apr</span>
                        <span>May</span>
                        <span>2023</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                    {/* Usage by Feature */}
                    <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-cyan-500/10">
                        <h3 className="text-lg font-bold text-white mb-4">Usage by Feature</h3>
                        <div className="h-48 flex items-end justify-between gap-3">
                            {[
                                { height: 65, color: "from-purple-600 to-purple-500", label: "Projects" },
                                { height: 85, color: "from-cyan-600 to-cyan-500", label: "Storage" },
                                { height: 95, color: "from-purple-600 to-pink-500", label: "Emails" },
                                { height: 75, color: "from-teal-600 to-teal-500", label: "API" },
                            ].map((bar, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <div className="w-full flex flex-col justify-end h-full">
                                        <div
                                            className={`bg-gradient-to-t ${bar.color} rounded-t-lg relative overflow-hidden group cursor-pointer`}
                                            style={{ height: `${bar.height}%` }}
                                        >
                                            <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                    <span className="text-[10px] text-slate-500 font-medium">{bar.label}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-white/5 text-xs text-slate-500">
                            <div className="flex justify-between">
                                <span>0K</span>
                                <span>100K</span>
                                <span>200K</span>
                                <span>300K</span>
                            </div>
                        </div>
                    </div>

                    {/* Partner Earnings */}
                    <div className="p-6 rounded-2xl bg-gradient-to-br from-emerald-900/40 to-teal-900/40 backdrop-blur-xl border border-emerald-500/20 shadow-2xl shadow-emerald-500/10">
                        <h3 className="text-sm font-bold text-emerald-300 mb-2">Partner Earnings</h3>
                        <div className="flex items-baseline gap-2 mb-1">
                            <span className="text-3xl font-bold text-white">${stats.partnerEarnings.toLocaleString()}</span>
                            <span className="text-sm text-emerald-400 font-bold">This Month</span>
                        </div>
                        <div className="flex items-center gap-1 text-emerald-400 text-sm font-bold">
                            <TrendingUp className="w-4 h-4" />
                            {stats.earningsGrowth}
                        </div>
                    </div>

                    {/* MRR Growth Mini Chart */}
                    <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl">
                        <h3 className="text-sm font-bold text-white mb-4">MRR Growth</h3>
                        <div className="h-24 flex items-end justify-between gap-1">
                            {[60, 65, 70, 75, 80, 85, 90, 95].map((height, i) => (
                                <div key={i} className="flex-1">
                                    <div
                                        className="bg-gradient-to-t from-indigo-600 to-purple-500 rounded-t"
                                        style={{ height: `${height}%` }}
                                    />
                                </div>
                            ))}
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] text-slate-500">
                            <span>2023</span>
                            <span>F-9</span>
                            <span>May</span>
                            <span>May</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Organizations Table */}
            <div className="rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 shadow-2xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
                    <h3 className="text-lg font-semibold text-white">Organizations</h3>
                    <div className="flex gap-2">
                        <button className="px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700/50 border border-white/10 rounded-lg text-sm text-white transition-all flex items-center gap-2">
                            <Zap className="w-3 h-3" /> View
                        </button>
                        <button className="px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700/50 border border-white/10 rounded-lg text-sm text-white transition-all">
                            Edit
                        </button>
                        <button className="px-3 py-1.5 bg-slate-800/50 hover:bg-slate-700/50 border border-white/10 rounded-lg text-sm text-white transition-all">
                            Suspend
                        </button>
                    </div>
                </div>
                <table className="w-full text-sm">
                    <thead className="text-xs text-slate-500 uppercase bg-slate-950/50">
                        <tr>
                            <th className="px-6 py-4 text-left">Organization</th>
                            <th className="px-6 py-4 text-left">Status</th>
                            <th className="px-6 py-4 text-left">Admins</th>
                            <th className="px-6 py-4 text-left">Plan</th>
                            <th className="px-6 py-4 text-left">Usage</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {recentOrgs.map((org, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-600 flex items-center justify-center text-white font-bold text-sm">
                                            {org.name.charAt(0)}
                                        </div>
                                        <span className="font-medium text-white">{org.name}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2.5 py-1 rounded-md text-xs font-bold ${org.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30' :
                                            org.status === 'Trial' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' :
                                                'bg-red-500/20 text-red-400 border border-red-500/30'
                                        }`}>{org.status}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white font-medium">{org.admins}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <select className="bg-slate-800/50 border border-white/10 rounded px-2 py-1 text-xs text-white focus:outline-none">
                                        <option>{org.plan}</option>
                                    </select>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${org.usage > 70 ? 'bg-gradient-to-r from-emerald-500 to-teal-500' :
                                                        org.usage > 40 ? 'bg-gradient-to-r from-cyan-500 to-blue-500' :
                                                            'bg-gradient-to-r from-purple-500 to-pink-500'
                                                    }`}
                                                style={{ width: `${org.usage}%` }}
                                            />
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <button className="p-1.5 text-slate-500 hover:text-cyan-400 rounded transition-colors">
                                            <Zap className="w-4 h-4" />
                                        </button>
                                        <button className="p-1.5 text-slate-500 hover:text-white rounded transition-colors">
                                            View
                                        </button>
                                        <button className="p-1.5 text-slate-500 hover:text-white rounded transition-colors">
                                            Edit
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function KPICard({ title, value, icon: Icon, gradient }: any) {
    return (
        <div className="p-6 rounded-2xl bg-slate-900/40 backdrop-blur-xl border border-white/10 hover:border-white/20 transition-all shadow-xl group relative overflow-hidden">
            <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
            <div className={`absolute -bottom-8 -right-8 w-24 h-24 bg-gradient-to-br ${gradient} opacity-10 rounded-full blur-2xl`} />

            <div className="relative">
                <div className={`inline-flex p-2.5 rounded-xl bg-gradient-to-br ${gradient} mb-3`}>
                    <Icon className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-slate-400 text-xs font-medium mb-2 uppercase tracking-wider">{title}</h3>
                <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
            </div>
        </div>
    );
}
