"use client";

import TaskQueue from "@/components/org/doer/TaskQueue";

export default function DoerTasks() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">My Tasks</h1>
                <p className="text-zinc-400">Your prioritized queue for today.</p>
            </div>
            <div className="max-w-4xl">
                <TaskQueue />
            </div>
        </div>
    );
}
