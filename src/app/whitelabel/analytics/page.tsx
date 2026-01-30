import { TrendingUp, Users, Building2, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";



export default async function WhiteLabelAnalytics() {
    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Analytics & Insights</h1>
                <p className="text-zinc-400">Track your white label performance and growth metrics.</p>
            </div>

            {/* Key Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <MetricCard
                    title="Total Revenue"
                    value="$48,500"
                    change="+18.2%"
                    trend="up"
                    icon={DollarSign}
                />
                <MetricCard
                    title="Active Organizations"
                    value="24"
                    change="+3"
                    trend="up"
                    icon={Building2}
                />
                <MetricCard
                    title="Total Users"
                    value="1,420"
                    change="+12.5%"
                    trend="up"
                    icon={Users}
                />
                <MetricCard
                    title="Churn Rate"
                    value="2.1%"
                    change="-0.5%"
                    trend="down"
                    icon={TrendingUp}
                />
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Revenue Growth */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <h3 className="text-lg font-bold text-white mb-6">Revenue Growth</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[42, 48, 45, 52, 58, 55, 62, 68, 65, 72, 78, 85].map((height, i) => (
                            <div key={i} className="flex-1 flex flex-col justify-end">
                                <div
                                    className="bg-gradient-to-t from-indigo-600 to-purple-600 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                                    style={{ height: `${height}%` }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-zinc-500">
                        <span>Jan</span>
                        <span>Dec</span>
                    </div>
                </div>

                {/* User Growth */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <h3 className="text-lg font-bold text-white mb-6">User Growth</h3>
                    <div className="h-64 flex items-end justify-between gap-2">
                        {[35, 42, 38, 45, 52, 48, 58, 65, 62, 70, 75, 82].map((height, i) => (
                            <div key={i} className="flex-1 flex flex-col justify-end">
                                <div
                                    className="bg-gradient-to-t from-emerald-600 to-teal-600 rounded-t-lg transition-all hover:opacity-80 cursor-pointer"
                                    style={{ height: `${height}%` }}
                                />
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-between mt-4 text-xs text-zinc-500">
                        <span>Jan</span>
                        <span>Dec</span>
                    </div>
                </div>
            </div>

            {/* Top Performing Organizations */}
            <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                <h3 className="text-lg font-bold text-white mb-6">Top Performing Organizations</h3>
                <div className="space-y-4">
                    {[
                        { name: "Acme Corp", revenue: "$2,400", users: 142, growth: "+22%" },
                        { name: "Innovation Labs", revenue: "$1,800", users: 52, growth: "+18%" },
                        { name: "Global Solutions", revenue: "$1,200", users: 89, growth: "+15%" },
                    ].map((org, i) => (
                        <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-zinc-800/50 border border-white/5 hover:border-indigo-500/20 transition-all">
                            <div className="flex items-center gap-4">
                                <div className="text-2xl font-bold text-zinc-600">#{i + 1}</div>
                                <div>
                                    <div className="font-bold text-white">{org.name}</div>
                                    <div className="text-xs text-zinc-500">{org.users} users</div>
                                </div>
                            </div>
                            <div className="flex items-center gap-6">
                                <div className="text-right">
                                    <div className="text-sm font-bold text-white">{org.revenue}</div>
                                    <div className="text-xs text-zinc-500">MRR</div>
                                </div>
                                <span className="text-sm font-bold text-emerald-400">{org.growth}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

function MetricCard({ title, value, change, trend, icon: Icon }: any) {
    const isPositive = trend === "up";
    const Arrow = isPositive ? ArrowUpRight : ArrowDownRight;

    return (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg hover:border-indigo-500/30 transition-all group">
            <div className="flex justify-between items-start mb-4">
                <div className="p-3 rounded-xl bg-zinc-800 text-indigo-400 group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5" />
                </div>
                <span className={`flex items-center text-xs font-bold px-2.5 py-1 rounded-full border ${isPositive
                    ? 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20'
                    : 'text-red-500 bg-red-500/10 border-red-500/20'
                    }`}>
                    <Arrow className="w-3 h-3 mr-1" />
                    {change}
                </span>
            </div>
            <h3 className="text-zinc-500 text-sm font-medium mb-1">{title}</h3>
            <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        </div>
    );
}
