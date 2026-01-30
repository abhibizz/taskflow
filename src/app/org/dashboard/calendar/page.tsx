"use client";

import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

export default function CalendarPage() {
    const days = Array.from({ length: 35 }, (_, i) => i + 1);

    return (
        <div className="h-[calc(100vh-8rem)] flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-1">Calendar</h1>
                    <p className="text-zinc-400">October 2025</p>
                </div>
                <div className="flex gap-4">
                    <div className="flex items-center bg-zinc-900 border border-white/5 rounded-lg p-1">
                        <button className="p-1 hover:bg-white/5 rounded"><ChevronLeft className="w-5 h-5 text-zinc-400" /></button>
                        <button className="px-3 text-sm font-medium text-white">Today</button>
                        <button className="p-1 hover:bg-white/5 rounded"><ChevronRight className="w-5 h-5 text-zinc-400" /></button>
                    </div>
                    <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                        <Plus className="w-4 h-4" /> New Event
                    </button>
                </div>
            </div>

            <div className="flex-1 bg-zinc-900 border border-white/5 rounded-xl overflow-hidden flex flex-col">
                {/* Weekday Header */}
                <div className="grid grid-cols-7 border-b border-white/5 text-center py-4 bg-black/20">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
                        <div key={day} className="text-sm font-bold text-zinc-500 uppercase tracking-widest">{day}</div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div className="flex-1 grid grid-cols-7 grid-rows-5">
                    {days.map((day, i) => (
                        <div key={i} className={`border-b border-r border-white/5 p-4 relative group hover:bg-white/[0.02] transition-colors ${day > 31 ? "opacity-30 bg-black/40" : ""}`}>
                            <span className={`text-sm font-medium ${day === 24 ? "bg-indigo-600 text-white w-7 h-7 flex items-center justify-center rounded-full" : "text-zinc-400"}`}>
                                {day > 31 ? day - 31 : day}
                            </span>

                            {/* Mock Events */}
                            {day === 8 && (
                                <div className="mt-2 p-1.5 rounded bg-emerald-500/10 border border-emerald-500/20 mb-1">
                                    <div className="text-xs font-bold text-emerald-400 truncate">Project Launch 🚀</div>
                                </div>
                            )}
                            {(day === 24 || day === 12) && (
                                <div className="mt-2 p-1.5 rounded bg-indigo-500/10 border border-indigo-500/20">
                                    <div className="text-xs font-bold text-indigo-400 truncate">Design Review</div>
                                    <div className="text-[10px] text-indigo-300/70">10:00 AM</div>
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
