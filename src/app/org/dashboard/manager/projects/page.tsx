import {
    Clock,
    AlertTriangle,
    CheckCircle,
    MoreHorizontal,
    Calendar,
    ArrowRight
} from "lucide-react";

export default function ManagerProjectsPage() {
    const projects = [
        { id: 1, name: "Q1 Marketing Campaign", status: "On Track", progress: 65, deadline: "Mar 30", members: 4 },
        { id: 2, name: "Mobile App Redesign", status: "At Risk", progress: 40, deadline: "Feb 15", members: 6, risk: "Budget overrun" },
        { id: 3, name: "Internal Automation", status: "Delayed", progress: 85, deadline: "Jan 20", members: 2, risk: "Tech debt" },
        { id: 4, name: "Customer Portal", status: "On Track", progress: 20, deadline: "Apr 10", members: 5 },
    ];

    return (
        <div className="space-y-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Projects</h1>
                    <p className="text-zinc-400">Track progress, manage deadlines, and mitigate risks.</p>
                </div>
                <button className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-2 px-4 rounded-lg transition-colors">
                    + New Project
                </button>
            </div>

            {/* Project Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                    <div key={project.id} className="group bg-zinc-900 border border-white/5 hover:border-indigo-500/50 p-6 rounded-xl transition-all hover:shadow-lg hover:shadow-indigo-500/10">
                        <div className="flex justify-between items-start mb-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${project.status === 'On Track' ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' :
                                    project.status === 'At Risk' ? 'bg-orange-500/10 text-orange-400 border-orange-500/20' :
                                        'bg-red-500/10 text-red-400 border-red-500/20'
                                }`}>
                                {project.status}
                            </span>
                            <button className="text-zinc-500 hover:text-white">
                                <MoreHorizontal className="w-5 h-5" />
                            </button>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-indigo-400 transition-colors">{project.name}</h3>

                        {project.risk && (
                            <div className="flex items-center gap-2 mb-4 text-xs text-orange-400 bg-orange-500/10 px-2 py-1 rounded w-fit">
                                <AlertTriangle className="w-3 h-3" />
                                {project.risk}
                            </div>
                        )}

                        <div className="space-y-2 mb-6">
                            <div className="flex justify-between text-sm text-zinc-400">
                                <span>Progress</span>
                                <span className="text-white font-medium">{project.progress}%</span>
                            </div>
                            <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden">
                                <div
                                    className={`h-full rounded-full ${project.status === 'On Track' ? 'bg-emerald-500' :
                                            project.status === 'At Risk' ? 'bg-orange-500' : 'bg-red-500'
                                        }`}
                                    style={{ width: `${project.progress}%` }}
                                />
                            </div>
                        </div>

                        <div className="flex justify-between items-center pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2 text-sm text-zinc-400">
                                <Calendar className="w-4 h-4" />
                                {project.deadline}
                            </div>
                            <div className="flex -space-x-2">
                                {[...Array(project.members)].map((_, i) => (
                                    <div key={i} className="w-7 h-7 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-[10px] text-zinc-400">
                                        P{i + 1}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
