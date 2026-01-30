"use client";

import { useState } from "react";
import { Search, Filter, LayoutGrid, List, MoreVertical, Calendar, DollarSign, User } from "lucide-react";
import Image from "next/image";

export default function ProjectList({ projects }: { projects: any[] }) {
    const [view, setView] = useState<'grid' | 'table'>('table');
    const [search, setSearch] = useState("");

    const filtered = projects.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.owner.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <div className="relative w-full md:w-96">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        placeholder="Search projects, owners..."
                        className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-white/5 rounded-lg text-sm text-white focus:outline-none focus:border-indigo-500 transition-colors"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex items-center gap-2">
                    <button className="flex items-center gap-2 px-3 py-2 bg-zinc-900 border border-white/5 rounded-lg text-sm text-zinc-300 hover:text-white transition-colors">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <div className="h-6 w-px bg-white/10 mx-1" />
                    <button
                        onClick={() => setView('grid')}
                        className={`p-2 rounded-lg transition-colors ${view === 'grid' ? 'bg-indigo-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white'}`}
                    >
                        <LayoutGrid className="w-4 h-4" />
                    </button>
                    <button
                        onClick={() => setView('table')}
                        className={`p-2 rounded-lg transition-colors ${view === 'table' ? 'bg-indigo-600 text-white' : 'bg-zinc-900 text-zinc-400 hover:text-white'}`}
                    >
                        <List className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* List View */}
            {view === 'table' ? (
                <div className="overflow-hidden rounded-xl border border-white/5 bg-zinc-900/50 backdrop-blur-sm">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-white/5 text-zinc-400 uppercase text-xs tracking-wider">
                            <tr>
                                <th className="px-6 py-4 font-medium">Project Name</th>
                                <th className="px-6 py-4 font-medium">Owner</th>
                                <th className="px-6 py-4 font-medium">Status</th>
                                <th className="px-6 py-4 font-medium">Progress</th>
                                <th className="px-6 py-4 font-medium">Budget</th>
                                <th className="px-6 py-4 font-medium">Due Date</th>
                                <th className="px-6 py-4 font-medium text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5 text-zinc-300">
                            {filtered.map((project) => (
                                <tr key={project.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div className="font-medium text-white">{project.name}</div>
                                        <div className="text-xs text-zinc-500">{project.team} Team</div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center text-xs text-white font-bold">
                                                {project.owner.charAt(0)}
                                            </div>
                                            <span>{project.owner}</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <StatusBadge status={project.status} />
                                    </td>
                                    <td className="px-6 py-4 w-48">
                                        <div className="flex items-center gap-3">
                                            <div className="flex-1 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                                <div className="h-full bg-indigo-500 rounded-full" style={{ width: `${project.progress}%` }} />
                                            </div>
                                            <span className="text-xs font-mono">{project.progress}%</span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 font-mono text-zinc-400">
                                        ${project.spent.toLocaleString()} <span className="text-zinc-600">/ ${project.budget.toLocaleString()}</span>
                                    </td>
                                    <td className="px-6 py-4">{new Date(project.dueDate).toLocaleDateString()}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-1 hover:bg-zinc-700 rounded transition-colors text-zinc-400 hover:text-white">
                                            <MoreVertical className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filtered.map((project) => (
                        <div key={project.id} className="p-6 rounded-xl bg-zinc-900 border border-white/5 hover:border-indigo-500/30 transition-all hover:shadow-lg hover:shadow-indigo-500/10 group">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <div className={`text-xs font-bold px-2 py-0.5 rounded mb-2 inline-block ${priorityColor(project.priority)}`}>
                                        {project.priority}
                                    </div>
                                    <h3 className="text-lg font-bold text-white group-hover:text-indigo-400 transition-colors">{project.name}</h3>
                                </div>
                                <StatusBadge status={project.status} />
                            </div>

                            <div className="space-y-4 mb-6">
                                <div>
                                    <div className="flex justify-between text-xs text-zinc-400 mb-1">
                                        <span>Progress</span>
                                        <span>{project.progress}%</span>
                                    </div>
                                    <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                                        <div className={`h-full rounded-full ${project.status === 'LATE' ? 'bg-red-500' : 'bg-indigo-500'}`} style={{ width: `${project.progress}%` }} />
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="flex items-center gap-2 text-zinc-400">
                                        <User className="w-4 h-4" /> {project.owner}
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-400">
                                        <DollarSign className="w-4 h-4" /> ${project.budget.toLocaleString()}
                                    </div>
                                    <div className="flex items-center gap-2 text-zinc-400 col-span-2">
                                        <Calendar className="w-4 h-4" /> Due {new Date(project.dueDate).toLocaleDateString()}
                                    </div>
                                </div>
                            </div>

                            <div className="t border-t border-white/5 pt-4 flex justify-between items-center">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => (
                                        <div key={i} className="w-8 h-8 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-xs text-zinc-400">
                                            U{i}
                                        </div>
                                    ))}
                                </div>
                                <button className="text-sm text-indigo-400 hover:text-indigo-300 font-medium">View Details &rarr;</button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

function StatusBadge({ status }: { status: string }) {
    const styles: any = {
        ACTIVE: "bg-purple-500/10 text-purple-400 border-purple-500/20",
        COMPLETED: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
        LATE: "bg-red-500/10 text-red-400 border-red-500/20",
        ON_HOLD: "bg-amber-500/10 text-amber-400 border-amber-500/20"
    };

    return (
        <span className={`px-2.5 py-1 rounded-full text-xs font-bold border ${styles[status] || styles.ACTIVE}`}>
            {status.replace('_', ' ')}
        </span>
    );
}

function priorityColor(priority: string) {
    switch (priority) {
        case 'CRITICAL': return 'bg-red-500 text-white';
        case 'HIGH': return 'bg-orange-500/20 text-orange-400';
        case 'MEDIUM': return 'bg-blue-500/20 text-blue-400';
        default: return 'bg-zinc-700 text-zinc-300';
    }
}
