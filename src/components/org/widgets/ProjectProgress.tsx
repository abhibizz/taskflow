"use client";

import { FolderOpen, MoreHorizontal, Clock } from "lucide-react";

const PROJECTS = [
    { name: "Q4 Marketing Campaign", progress: 75, status: "On Track", due: "2 days left" },
    { name: "Mobile App Redesign", progress: 30, status: "Delayed", due: "Overdue" },
    { name: "API Migration", progress: 90, status: "On Track", due: "1 week left" },
];

export default function ProjectProgress() {
    return (
        <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
            <div className="flex justify-between items-center mb-6">
                <div className="flex items-center gap-2">
                    <FolderOpen className="w-5 h-5 text-zinc-400" />
                    <h3 className="font-bold text-white">Active Projects</h3>
                </div>
                <button className="text-zinc-500 hover:text-white transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                </button>
            </div>

            <div className="space-y-6">
                {PROJECTS.map((project, i) => (
                    <div key={i}>
                        <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-sm text-white">{project.name}</span>
                            <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${project.status === "On Track"
                                    ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/20"
                                    : "bg-red-500/10 text-red-400 border-red-500/20"
                                }`}>
                                {project.status}
                            </span>
                        </div>

                        <div className="h-2 w-full bg-zinc-800 rounded-full overflow-hidden mb-2">
                            <div
                                className={`h-full rounded-full ${project.status === "On Track" ? "bg-emerald-500" : "bg-red-500"
                                    }`}
                                style={{ width: `${project.progress}%` }}
                            ></div>
                        </div>

                        <div className="flex justify-between items-center text-xs text-zinc-500">
                            <span>{project.progress}% Complete</span>
                            <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {project.due}
                            </span>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-2 text-xs font-medium text-zinc-500 hover:text-white transition-colors py-2">
                View All Projects
            </button>
        </div>
    );
}
