

import TeamWorkload from "@/components/org/manager/TeamWorkload";
import { Users, Clock, AlertTriangle, Target, CheckCircle2, TrendingUp, Calendar } from "lucide-react";
import { getManagerStats } from "@/actions/organization";



export default async function ManagerDashboard() {
    const stats = await getManagerStats();

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Team Execution</h1>
                    <p className="text-zinc-400">Sprint overview and resource management.</p>
                </div>
                <div className="flex items-center gap-2 bg-zinc-900 border border-white/5 p-1 rounded-lg">
                    <span className="text-sm font-bold text-zinc-500 px-3">Sprint 42</span>
                    <div className="h-4 w-[1px] bg-white/10"></div>
                    <span className="text-sm font-bold text-white px-3">Oct 14 - Oct 25</span>
                </div>
            </div>

            {/* Sprint Progress Hero */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 p-8 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-black border border-indigo-500/20 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-32 bg-indigo-600/10 blur-[100px] rounded-full"></div>
                    <div className="relative z-10">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-xl font-bold text-white mb-1">Sprint Progress</h3>
                                <p className="text-sm text-zinc-400">4 days remaining • <span className="text-indigo-400">On Track</span></p>
                            </div>
                            <div className="flex gap-2">
                                <span className="text-xs font-bold bg-black/40 border border-white/10 px-3 py-1 rounded-full text-zinc-300">Total Points: 140</span>
                            </div>
                        </div>

                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-2">
                                    <span className="text-zinc-300">Completion</span>
                                    <span className="font-bold text-white">68%</span>
                                </div>
                                <div className="h-4 w-full bg-black/40 rounded-full overflow-hidden border border-white/5">
                                    <div className="h-full bg-gradient-to-r from-indigo-600 to-purple-500 w-[68%] relative">
                                        <div className="absolute top-0 right-0 h-full w-full bg-[url('/stripes.png')] opacity-20"></div>
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 pt-4">
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-white">42</div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-wider">To Do</div>
                                </div>
                                <div className="text-center border-x border-white/5">
                                    <div className="text-2xl font-bold text-indigo-400">28</div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-wider">In Progress</div>
                                </div>
                                <div className="text-center">
                                    <div className="text-2xl font-bold text-emerald-400">56</div>
                                    <div className="text-xs text-zinc-500 uppercase tracking-wider">Done</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <KPIWidget title="Team Capacity" value="92%" icon={Users} color="emerald" desc="High availability" />
                    <KPIWidget title="Pending Reviews" value="5" icon={CheckCircle2} color="orange" desc="Needs attention" />
                    <KPIWidget title="Cycle Time" value="2.4d" icon={Clock} color="blue" desc="-0.5d vs avg" />
                </div>
            </div>

            {/* Workload Matrix */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-bold text-white">Member Workload</h3>
                        <button className="text-sm text-indigo-400 hover:text-indigo-300">Manage Assignments</button>
                    </div>
                    <TeamWorkload />
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 h-fit">
                    <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                        <Target className="w-5 h-5 text-zinc-400" /> Deliverables Queue
                    </h3>
                    <div className="space-y-4">
                        {[
                            { title: "Q4 Marketing Deck", assignee: "Sarah L.", status: "Review", time: "2h ago" },
                            { title: "API Documentation", assignee: "Mike R.", status: "Review", time: "4h ago" },
                            { title: "Homepage Redesign", assignee: "John D.", status: "Blocked", time: "Yesterday" },
                        ].map((item, i) => (
                            <div key={i} className="p-4 rounded-xl bg-zinc-800/50 border border-white/5 hover:border-indigo-500/20 transition-all cursor-pointer">
                                <div className="flex justify-between items-start mb-2">
                                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${item.status === 'Review' ? 'bg-orange-500/10 text-orange-400' : 'bg-red-500/10 text-red-500'
                                        }`}>{item.status}</span>
                                    <span className="text-[10px] text-zinc-500">{item.time}</span>
                                </div>
                                <h4 className="font-bold text-zinc-200 text-sm mb-1">{item.title}</h4>
                                <div className="flex items-center gap-2">
                                    <div className="w-4 h-4 rounded-full bg-zinc-700 flex items-center justify-center text-[8px]">SL</div>
                                    <span className="text-xs text-zinc-500">{item.assignee}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

function KPIWidget({ title, value, icon: Icon, color, desc }: any) {
    return (
        <div className="p-5 rounded-xl bg-zinc-900 border border-white/5 flex items-center gap-4 hover:border-white/10 transition-colors">
            <div className={`p-3 rounded-lg bg-${color}-500/10 text-${color}-500`}>
                <Icon className="w-6 h-6" />
            </div>
            <div>
                <div className="text-2xl font-bold text-white">{value}</div>
                <div className="text-sm text-zinc-400 font-medium">{title}</div>
            </div>
        </div>
    );
}
