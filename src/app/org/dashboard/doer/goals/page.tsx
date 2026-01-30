"use client";

import { Target, Flag, TrendingUp, Plus } from "lucide-react";

const GOALS = [
    {
        id: 1,
        title: "Complete Advanced React Course",
        category: "Learning",
        current: 8,
        target: 12,
        unit: "modules",
        deadline: "Feb 28"
    },
    {
        id: 2,
        title: "Ship 5 Major Features",
        category: "Quarterly OKR",
        current: 3,
        target: 5,
        unit: "features",
        deadline: "Mar 31"
    },
    {
        id: 3,
        title: "Reduce Bug Backlog",
        category: "Maintenance",
        current: 15,
        target: 20,
        unit: "bugs",
        deadline: "Feb 15"
    },
];

export default function DoerGoalsPage() {
    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">My Goals</h1>
                    <p className="text-zinc-400">Track your personal growth and quarterly objectives.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors font-medium">
                    <Plus className="w-5 h-5" /> Set New Goal
                </button>
            </div>

            {/* Goal Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {GOALS.map((goal) => {
                    const percentage = Math.round((goal.current / goal.target) * 100);

                    return (
                        <div key={goal.id} className="p-6 rounded-xl bg-zinc-900 border border-white/5 hover:border-indigo-500/30 transition-all group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                    <Target className="w-6 h-6" />
                                </div>
                                <span className="text-xs font-medium text-zinc-500 bg-white/5 px-2 py-1 rounded">
                                    {goal.category}
                                </span>
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2">{goal.title}</h3>
                            <div className="text-sm text-zinc-400 mb-6 flex items-center gap-2">
                                <Flag className="w-4 h-4" /> Due {goal.deadline}
                            </div>

                            <div className="space-y-3">
                                <div className="flex justify-between text-sm font-medium">
                                    <span className="text-white">{percentage}% Complete</span>
                                    <span className="text-zinc-500">{goal.current} / {goal.target} {goal.unit}</span>
                                </div>
                                <div className="h-3 w-full bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: `${percentage}%` }}
                                    ></div>
                                </div>
                            </div>
                        </div>
                    );
                })}

                {/* Create Placeholder */}
                <button className="p-6 rounded-xl border-2 border-dashed border-white/10 hover:border-indigo-500/50 hover:bg-white/5 transition-all flex flex-col items-center justify-center text-zinc-500 hover:text-indigo-400 group">
                    <div className="p-4 rounded-full bg-white/5 group-hover:bg-indigo-500/10 mb-4 transition-colors">
                        <TrendingUp className="w-8 h-8" />
                    </div>
                    <span className="font-bold">Challenge Yourself</span>
                    <span className="text-sm mt-1">Add a stretch goal</span>
                </button>
            </div>
        </div>
    );
}
