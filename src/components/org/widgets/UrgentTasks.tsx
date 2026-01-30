"use client";

const TASKS = [
    { name: "Project 1", progress: 90 },
    { name: "Project 2", progress: 75 },
    { name: "Project 3", progress: 45 },
    { name: "Project 4", progress: 20 },
];

export default function UrgentTasks() {
    return (
        <div className="bg-zinc-900 rounded-2xl p-6 border border-white/5 mb-6">
            <h3 className="text-lg font-bold text-white mb-6">Urgently task</h3>
            <div className="space-y-5">
                {TASKS.map((task, i) => (
                    <div key={i}>
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-bold text-zinc-300">{task.name}</span>
                        </div>
                        <div className="h-3 w-full bg-black/40 rounded-full overflow-hidden">
                            <div
                                className="h-full bg-zinc-200 rounded-full"
                                style={{ width: `${task.progress}%` }}
                            ></div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="flex justify-between text-xs text-zinc-500 font-bold mt-2 px-1">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
            </div>
        </div>
    );
}
