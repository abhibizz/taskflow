"use client";

import { Plus, MoreHorizontal, MessageSquare, Paperclip } from "lucide-react";

const COLUMNS = [
    { name: "Backlog", color: "bg-zinc-500", tasks: 2 },
    { name: "To Do", color: "bg-blue-500", tasks: 4 },
    { name: "In Progress", color: "bg-indigo-500", tasks: 3 },
    { name: "In Review", color: "bg-amber-500", tasks: 1 },
    { name: "Done", color: "bg-emerald-500", tasks: 12 },
];

export default function TasksPage() {
    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1">Task Board</h1>
                    <p className="text-zinc-400">Sprint 42 • Ends in 3 days</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex -space-x-2 mr-4">
                        {[1, 2, 3, 4].map(i => (
                            <div key={i} className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-black flex items-center justify-center text-xs text-white">
                                {i}
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="flex-1 overflow-x-auto pb-4">
                <div className="flex gap-6 h-full min-w-max">
                    {COLUMNS.map((col) => (
                        <div key={col.name} className="w-80 flex flex-col rounded-xl bg-zinc-900 border border-white/5 h-full">
                            {/* Column Header */}
                            <div className="p-4 border-b border-white/5 flex justify-between items-center">
                                <div className="flex items-center gap-2">
                                    <div className={`w-2 h-2 rounded-full ${col.color}`}></div>
                                    <h3 className="font-bold text-white text-sm">{col.name}</h3>
                                    <span className="bg-white/10 text-zinc-400 text-xs px-2 py-0.5 rounded-full">{col.tasks}</span>
                                </div>
                                <div className="flex gap-1">
                                    <button className="text-zinc-500 hover:text-white p-1 rounded hover:bg-white/5"><Plus className="w-4 h-4" /></button>
                                    <button className="text-zinc-500 hover:text-white p-1 rounded hover:bg-white/5"><MoreHorizontal className="w-4 h-4" /></button>
                                </div>
                            </div>

                            {/* Task List */}
                            <div className="p-3 flex-1 overflow-y-auto space-y-3">
                                {Array.from({ length: col.tasks }).map((_, i) => (
                                    <div key={i} className="p-4 rounded-lg bg-black/40 border border-white/5 hover:border-indigo-500/50 hover:shadow-lg transition-all cursor-grab active:cursor-grabbing group">
                                        <div className="flex justify-between items-start mb-2">
                                            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded uppercase tracking-wider">Design</span>
                                            <button className="opacity-0 group-hover:opacity-100 text-zinc-500 hover:text-white"><MoreHorizontal className="w-4 h-4" /></button>
                                        </div>
                                        <h4 className="text-sm font-medium text-white mb-3 leading-snug">
                                            Update the color palette for the new dashboard
                                        </h4>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-3 text-zinc-500">
                                                <div className="flex items-center gap-1 text-xs">
                                                    <MessageSquare className="w-3 h-3" /> 2
                                                </div>
                                                <div className="flex items-center gap-1 text-xs">
                                                    <Paperclip className="w-3 h-3" /> 1
                                                </div>
                                            </div>
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-purple-500 to-pink-500"></div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
