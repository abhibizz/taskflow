"use client";

import { useState } from "react";
import {
    TrendingUp,
    Activity,
    PieChart as PieChartIcon,
    Calendar,
    ChevronDown
} from "lucide-react";

// ----------------------------------------------------------------------
// MOCK DATASETS
// ----------------------------------------------------------------------

const DATA_SETS = {
    week: {
        revenue: [1500, 2300, 3200, 2900, 3800, 4200, 4800],
        revenueLabels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        growth: [
            { name: 'Mon', users: 120, orgs: 5 },
            { name: 'Tue', users: 132, orgs: 8 },
            { name: 'Wed', users: 101, orgs: 8 },
            { name: 'Thu', users: 134, orgs: 12 },
            { name: 'Fri', users: 290, orgs: 15 },
            { name: 'Sat', users: 230, orgs: 20 },
            { name: 'Sun', users: 210, orgs: 18 },
        ],
        distribution: [
            { name: 'Enterprise', value: 35, color: '#8b5cf6' },
            { name: 'Pro', value: 45, color: '#6366f1' },
            { name: 'Starter', value: 20, color: '#10b981' },
        ]
    },
    month: {
        revenue: [12000, 15000, 11000, 18000],
        revenueLabels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        growth: [
            { name: 'W1', users: 540, orgs: 25 },
            { name: 'W2', users: 620, orgs: 32 },
            { name: 'W3', users: 580, orgs: 28 },
            { name: 'W4', users: 710, orgs: 45 },
        ],
        distribution: [
            { name: 'Enterprise', value: 40, color: '#8b5cf6' },
            { name: 'Pro', value: 40, color: '#6366f1' },
            { name: 'Starter', value: 20, color: '#10b981' },
        ]
    },
    year: {
        revenue: [4000, 3000, 2000, 2780, 1890, 2390, 3490, 4200, 5100, 5800, 6500, 7200],
        revenueLabels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        growth: [
            { name: 'Q1', users: 1200, orgs: 50 },
            { name: 'Q2', users: 1800, orgs: 85 },
            { name: 'Q3', users: 2400, orgs: 120 },
            { name: 'Q4', users: 3100, orgs: 180 },
        ],
        distribution: [
            { name: 'Enterprise', value: 50, color: '#8b5cf6' },
            { name: 'Pro', value: 30, color: '#6366f1' },
            { name: 'Starter', value: 20, color: '#10b981' },
        ]
    }
};

type TimeRange = 'week' | 'month' | 'year';

export default function DashboardInteractive() {
    const [timeRange, setTimeRange] = useState<TimeRange>('year');

    const currentData = DATA_SETS[timeRange];

    return (
        <div className="space-y-6">
            {/* Control Bar */}
            <div className="flex justify-end">
                <div className="inline-flex bg-zinc-900 border border-white/10 rounded-lg p-1">
                    {(['week', 'month', 'year'] as TimeRange[]).map((range) => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-all capitalize ${timeRange === range
                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/20'
                                    : 'text-zinc-400 hover:text-white hover:bg-white/5'
                                }`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {/* Charts Section */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Revenue Chart */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-lg">Revenue Growth</h3>
                            <p className="text-zinc-400 text-xs">Monthly Recurring Revenue (MRR)</p>
                        </div>
                        <Activity className="w-5 h-5 text-indigo-500" />
                    </div>
                    <div className="h-[300px] w-full bg-zinc-950/30 rounded-lg p-4 relative">
                        <SimpleAreaChart
                            data={currentData.revenue}
                            labels={currentData.revenueLabels}
                            color="#6366f1"
                        />
                    </div>
                </div>

                {/* Pie Chart - User Distribution */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-lg">Plan Distribution</h3>
                            <p className="text-zinc-400 text-xs">Users by Subscription Tier</p>
                        </div>
                        <PieChartIcon className="w-5 h-5 text-purple-500" />
                    </div>
                    <div className="h-[300px] w-full flex flex-col items-center justify-center relative">
                        <SimplePieChart data={currentData.distribution} />
                    </div>
                </div>

                {/* Growth Chart (Bar) */}
                <div className="lg:col-span-3 p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <h3 className="font-semibold text-lg">Weekly Engagement</h3>
                            <p className="text-zinc-400 text-xs">Active Users vs. New Orgs</p>
                        </div>
                        <TrendingUp className="w-5 h-5 text-emerald-500" />
                    </div>
                    <div className="h-[300px] w-full bg-zinc-950/30 rounded-lg p-4">
                        <SimpleBarChart data={currentData.growth} />
                    </div>
                </div>
            </div>
        </div>
    );
}

// ----------------------------------------------------------------------
// SVG CHARTS (No Dependencies)
// ----------------------------------------------------------------------

function SimpleAreaChart({ data, labels, color }: { data: number[], labels: string[], color: string }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1; // Prevent division by zero

    // Generate path points
    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * 100;
        const y = 100 - ((val - min) / range) * 80 - 10; // Simple normalization
        return `${x},${y}`;
    }).join(' ');

    const fillPath = `M0,100 ${points} L100,100 Z`;

    return (
        <div className="w-full h-full flex flex-col justify-end">
            <svg viewBox="0 0 100 100" className="w-full h-full overflow-visible" preserveAspectRatio="none">
                <path d={fillPath} fill={color} fillOpacity="0.2" className="transition-all duration-500 ease-in-out" />
                <polyline points={points} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" className="transition-all duration-500 ease-in-out" />
            </svg>
            <div className="flex justify-between mt-2 text-xs text-zinc-600 font-mono">
                <span>{labels[0]}</span>
                <span>{labels[labels.length - 1]}</span>
            </div>
        </div>
    )
}

function SimpleBarChart({ data }: { data: any[] }) {
    const maxUsers = Math.max(...data.map(d => d.users));
    const maxOrgs = Math.max(...data.map(d => d.orgs));

    return (
        <div className="w-full h-full flex justify-between gap-2 items-end">
            {data.map((item, i) => (
                <div key={i} className="flex-1 h-full flex flex-col justify-end items-center gap-2 group">
                    <div className="w-full flex items-end justify-center gap-1 h-full">
                        {/* User Bar */}
                        <div
                            className="bg-emerald-500/80 w-3 rounded-t-sm group-hover:bg-emerald-500 transition-all duration-500 ease-out hover:scale-y-105 origin-bottom"
                            style={{ height: `${Math.max((item.users / maxUsers) * 100, 4)}%` }}
                        ></div>
                        {/* Org Bar */}
                        <div
                            className="bg-blue-500/80 w-3 rounded-t-sm group-hover:bg-blue-500 transition-all duration-500 ease-out hover:scale-y-105 origin-bottom"
                            style={{ height: `${Math.max((item.orgs / maxOrgs) * 80, 4)}%` }}
                        ></div>
                    </div>
                    <span className="text-[10px] text-zinc-500 uppercase font-medium pt-2 border-t border-transparent group-hover:border-white/10 w-full text-center truncate">{item.name}</span>
                </div>
            ))}
        </div>
    )
}

function SimplePieChart({ data }: { data: any[] }) {
    const total = data.reduce((acc, item) => acc + item.value, 0);
    let cumulative = 0;

    return (
        <div className="relative w-48 h-48">
            <svg viewBox="0 0 100 100" className="transform -rotate-90 w-full h-full">
                {data.map((item, i) => {
                    const start = cumulative;
                    const end = cumulative + (item.value / total) * 100;
                    cumulative = end;

                    // Convert percentage to dasharray for stroke-based donut
                    const dashArray = `${(item.value / total) * 314} 314`; // 2*PI*50 ≈ 314
                    const offset = - (start / 100) * 314;

                    return (
                        <circle
                            key={i}
                            cx="50"
                            cy="50"
                            r="40"
                            fill="transparent"
                            stroke={item.color}
                            strokeWidth="12"
                            strokeDasharray={dashArray}
                            strokeDashoffset={offset}
                            className="transition-all duration-1000 ease-out hover:opacity-80"
                        />
                    );
                })}
            </svg>
            <div className="absolute inset-0 flex items-center justify-center flex-col pointer-events-none">
                <span className="text-2xl font-bold text-white">100%</span>
                <span className="text-[10px] text-zinc-500">Distribution</span>
            </div>

            {/* Legend */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 flex gap-4 text-xs whitespace-nowrap">
                {data.map((item, i) => (
                    <div key={i} className="flex items-center gap-1.5">
                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }}></div>
                        <span className="text-zinc-400">{item.name}</span>
                    </div>
                ))}
            </div>
        </div>
    )
}
