"use client";

import { useState } from "react";
import {
    CheckCircle,
    Circle,
    Clock,
    PlayCircle,
    MoreHorizontal,
    Filter
} from "lucide-react";

const MOCK_TASKS = [
    { id: 1, title: "Design Landing Page Hero", project: "Marketing Site", priority: "High", status: "In Progress", due: "Today" },
    { id: 2, title: "Fix Navigation Bug", project: "Mobile App", priority: "Medium", status: "To Do", due: "Tomorrow" },
    { id: 3, title: "Write API Documentation", project: "Core Platform", priority: "Low", status: "To Do", due: "Next Week" },
    { id: 4, title: "Update User Icons", project: "Design System", priority: "Medium", status: "Done", due: "Yesterday" },
];

export default function TaskQueue() {
    const [tasks, setTasks] = useState(MOCK_TASKS);
    const [filter, setFilter] = useState("All");

    const filteredTasks = tasks.filter(t => filter === "All" || t.status === filter);

    const toggleStatus = (id: number) => {
        setTasks(tasks.map(t => {
            if (t.id === id) {
                return { ...t, status: t.status === "Done" ? "To Do" : "Done" };
            }
            return t;
        }));
    };

    return (
        <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden flex flex-col h-full">
            <div className="p-6 border-b border-white/5 flex justify-between items-center">
                <h3 className="font-bold text-white text-lg">My Tasks</h3>
                <div className="flex gap-2">
                    {["All", "To Do", "In Progress", "Done"].map((status) => (
                        <button
                            key={status}
                            onClick={() => setFilter(status)}
                            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${filter === status
                                    ? "bg-indigo-600 text-white"
                                    : "bg-zinc-800 text-zinc-400 hover:text-white"
                                }`}
                        >
                            {status}
                        </button>
                    ))}
                </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {filteredTasks.map((task) => (
                    <div key={task.id} className="group p-4 rounded-xl bg-black/20 border border-white/5 hover:border-indigo-500/30 transition-all flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <button
                                onClick={() => toggleStatus(task.id)}
                                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${task.status === "Done"
                                        ? "bg-emerald-500 border-emerald-500 text-black"
                                        : "border-zinc-600 text-transparent hover:border-indigo-500"
                                    }`}
                            >
                                <CheckCircle className="w-4 h-4" />
                            </button>

                            <div>
                                <h4 className={`font-medium ${task.status === "Done" ? "text-zinc-500 line-through" : "text-white"}`}>
                                    {task.title}
                                </h4>
                                <div className="flex items-center gap-3 text-xs text-zinc-500 mt-1">
                                    <span className="bg-white/5 px-2 py-0.5 rounded text-zinc-400">{task.project}</span>
                                    <span className={`flex items-center gap-1 ${task.priority === "High" ? "text-red-400" :
                                            task.priority === "Medium" ? "text-orange-400" : "text-blue-400"
                                        }`}>
                                        <Circle className="w-2 h-2 fill-current" /> {task.priority}
                                    </span>
                                    <span className="flex items-center gap-1">
                                        <Clock className="w-3 h-3" /> {task.due}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            {task.status !== "Done" && (
                                <button className="p-2 rounded-lg bg-indigo-500/10 text-indigo-400 hover:bg-indigo-500 hover:text-white transition-colors">
                                    <PlayCircle className="w-4 h-4" />
                                </button>
                            )}
                            <button className="p-2 rounded-lg hover:bg-white/10 text-zinc-400 transition-colors">
                                <MoreHorizontal className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}

                {filteredTasks.length === 0 && (
                    <div className="text-center py-12 text-zinc-500">
                        No tasks found in this category.
                    </div>
                )}
            </div>
        </div>
    );
}
