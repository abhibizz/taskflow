"use client";

import { CheckSquare } from "lucide-react";
import TaskQueue from "@/components/org/doer/TaskQueue";

export default function OwnerTaskBoard() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Task Board</h1>
                <p className="text-zinc-400">Monitor and manage tasks across your organization.</p>
            </div>

            {/* Reusing existing robust task queue for now, wrapped in a premium container */}
            <div className="rounded-xl border border-white/5 bg-zinc-900 overflow-hidden shadow-2xl">
                <div className="p-4 border-b border-white/5 flex justify-between items-center bg-zinc-900/50 backdrop-blur-sm">
                    <div className="flex items-center gap-2 text-zinc-300 font-medium">
                        <CheckSquare className="w-4 h-4 text-indigo-400" />
                        <span>All Organization Tasks</span>
                    </div>
                </div>
                <div className="p-6">
                    <TaskQueue />
                </div>
            </div>
        </div>
    );
}
