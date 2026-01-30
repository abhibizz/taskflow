"use client";

import { useState, useEffect } from "react";
import { Play, Pause, Square, History } from "lucide-react";

export default function TimeTracker() {
    const [isRunning, setIsRunning] = useState(false);
    const [seconds, setSeconds] = useState(0);
    const [logs, setLogs] = useState([
        { id: 1, task: "Deep Work Session", duration: "1h 30m", time: "10:00 AM - 11:30 AM" },
        { id: 2, task: "Team Sync", duration: "45m", time: "9:00 AM - 9:45 AM" },
    ]);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (isRunning) {
            interval = setInterval(() => {
                setSeconds(s => s + 1);
            }, 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning]);

    const formatTime = (totalSeconds: number) => {
        const h = Math.floor(totalSeconds / 3600).toString().padStart(2, '0');
        const m = Math.floor((totalSeconds % 3600) / 60).toString().padStart(2, '0');
        const s = (totalSeconds % 60).toString().padStart(2, '0');
        return `${h}:${m}:${s}`;
    };

    const handleStop = () => {
        setIsRunning(false);
        if (seconds > 0) {
            const h = Math.floor(seconds / 3600);
            const m = Math.floor((seconds % 3600) / 60);
            const duration = `${h > 0 ? h + 'h ' : ''}${m}m`;

            setLogs([{
                id: Date.now(),
                task: "Uncategorized Session",
                duration: duration || "1m",
                time: "Just now"
            }, ...logs]);

            setSeconds(0);
        }
    };

    return (
        <div className="space-y-6">
            {/* Active Timer Card */}
            <div className={`relative p-6 rounded-xl border transition-all ${isRunning
                ? "bg-indigo-900/20 border-indigo-500/50 shadow-[0_0_30px_-10px_rgba(79,70,229,0.3)]"
                : "bg-zinc-900 border-white/5"
                }`}>
                {isRunning && (
                    <span className="absolute top-4 right-4 flex h-3 w-3">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500"></span>
                    </span>
                )}

                <h3 className="text-zinc-400 font-medium mb-2">Current Session</h3>
                <div className="text-5xl font-mono font-bold text-white tracking-widest mb-6">
                    {formatTime(seconds)}
                </div>

                <div className="flex gap-4">
                    {!isRunning ? (
                        <button
                            onClick={() => setIsRunning(true)}
                            className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                        >
                            <Play className="w-5 h-5 fill-current" /> Start Focus
                        </button>
                    ) : (
                        <>
                            <button
                                onClick={() => setIsRunning(false)}
                                className="flex-1 bg-zinc-800 hover:bg-zinc-700 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                            >
                                <Pause className="w-5 h-5 fill-current" /> Pause
                            </button>
                            <button
                                onClick={handleStop}
                                className="flex-1 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 py-3 rounded-lg font-bold flex items-center justify-center gap-2 transition-colors"
                            >
                                <Square className="w-5 h-5 fill-current" /> Stop
                            </button>
                        </>
                    )}
                </div>
            </div>

            {/* Recent Logs */}
            <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden">
                <div className="p-4 border-b border-white/5 flex items-center gap-2 text-zinc-400">
                    <History className="w-4 h-4" />
                    <span className="text-sm font-semibold">Today&apos;s Activity</span>
                </div>
                <div className="divide-y divide-white/5">
                    {logs.map((log) => (
                        <div key={log.id} className="p-4 flex justify-between items-center hover:bg-white/5 transition-colors">
                            <div>
                                <div className="text-white font-medium text-sm">{log.task}</div>
                                <div className="text-xs text-zinc-500">{log.time}</div>
                            </div>
                            <div className="text-sm font-mono text-indigo-400 bg-indigo-500/10 px-2 py-1 rounded">
                                {log.duration}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
