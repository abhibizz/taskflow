"use client";

import TaskQueue from "@/components/org/doer/TaskQueue";
import { CheckSquare } from "lucide-react";

export default function ManagerTasks() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Team Tasks</h1>
                <p className="text-zinc-400">Oversee and assign tasks to your team members.</p>
            </div>

            <div className="rounded-xl border border-white/5 bg-zinc-900">
                <div className="p-6">
                    <TaskQueue />
                </div>
            </div>
        </div>
    );
}
