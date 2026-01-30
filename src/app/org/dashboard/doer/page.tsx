import TaskQueue from "@/components/org/doer/TaskQueue";
import TimeTracker from "@/components/org/doer/TimeTracker";
import { CheckSquare, Target, Clock, Trophy, Zap } from "lucide-react";
import { getDoerStats } from "@/actions/organization";



export default async function DoerDashboard() {
    const stats = await getDoerStats();

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Workspace</h1>
                    <p className="text-zinc-400">Your personal command center.</p>
                </div>
                <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-900/20 to-emerald-800/20 border border-emerald-500/20 px-4 py-2 rounded-full">
                    <Zap className="w-4 h-4 text-emerald-400 fill-emerald-400 animate-pulse" />
                    <span className="text-sm font-bold text-emerald-400">Focus Mode Active</span>
                </div>
            </div>

            {/* Premium KPI Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-violet-700 text-white shadow-xl shadow-indigo-500/20 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-16 bg-white/10 blur-3xl rounded-full -mr-8 -mt-8 group-hover:scale-150 transition-transform duration-700"></div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm"><Trophy className="w-5 h-5 text-indigo-100" /></div>
                            <span className="font-bold text-indigo-100 text-sm uppercase tracking-wide">Daily Goal</span>
                        </div>
                        <div className="text-4xl font-bold mb-1">{stats.dailyGoal.current}<span className="text-indigo-300/80 text-xl font-normal">/{stats.dailyGoal.total}</span></div>
                        <div className="w-full bg-black/20 h-1.5 rounded-full overflow-hidden">
                            <div className="bg-white h-full" style={{ width: `${(stats.dailyGoal.current / stats.dailyGoal.total) * 100}%` }}></div>
                        </div>
                    </div>
                </div>

                <KPICard title="Time Logged" value={stats.timeLogged} sub="Today" icon={Clock} color="zinc" />
                <KPICard title="Pending Tasks" value={stats.pendingTasks} sub="High Priority" icon={CheckSquare} color="orange" />
                <KPICard title="Efficiency" value={stats.efficiency} sub="On Time Delivery" icon={Target} color="emerald" />
            </div>

            {/* Main Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left: Task Management */}
                <div className="lg:col-span-2 min-h-[600px] bg-zinc-900/50 border border-white/5 rounded-2xl p-1">
                    <TaskQueue />
                </div>

                {/* Right: Time Tracking */}
                <div className="lg:col-span-1">
                    <div className="sticky top-6">
                        <TimeTracker />
                    </div>
                </div>
            </div>
        </div>
    );
}

function KPICard({ title, value, sub, icon: Icon, color }: any) {
    return (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 hover:border-indigo-500/30 transition-all shadow-lg group">
            <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-zinc-800 text-${color}-400 group-hover:text-white group-hover:scale-110 transition-all`}>
                    <Icon className="w-6 h-6" />
                </div>
                <div>
                    <div className="text-xs font-bold text-zinc-500 uppercase tracking-wider">{title}</div>
                    <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
                </div>
            </div>
            <div className="text-xs text-zinc-500 pl-1">{sub}</div>
        </div>
    );
}
