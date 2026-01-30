"use client";

import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, Users, AlertCircle, CheckCircle } from "lucide-react";

export default function AdminSchedule() {
    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Schedule & Shifts</h1>
                    <p className="text-zinc-400">Manage team availability and coverage planning.</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 bg-zinc-900 border border-white/5 p-1 rounded-lg">
                        <button className="p-1.5 hover:bg-white/5 rounded text-zinc-400 hover:text-white transition-colors"><ChevronLeft className="w-4 h-4" /></button>
                        <span className="text-sm font-bold text-white px-3">October 2024</span>
                        <button className="p-1.5 hover:bg-white/5 rounded text-zinc-400 hover:text-white transition-colors"><ChevronRight className="w-4 h-4" /></button>
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20 font-medium text-sm">
                        <Clock className="w-4 h-4" /> New Shift
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Main Calendar Area */}
                <div className="lg:col-span-3 space-y-6">
                    {/* Coverage Bar */}
                    <div className="bg-zinc-900/50 border border-white/5 rounded-xl p-4 flex items-center justify-between">
                        <div className="flex gap-8">
                            <div>
                                <div className="text-xs text-zinc-500 font-bold uppercase mb-1">Morning Coverage</div>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-24 bg-zinc-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-emerald-500 w-[90%]"></div>
                                    </div>
                                    <span className="text-xs font-mono text-emerald-400">90%</span>
                                </div>
                            </div>
                            <div>
                                <div className="text-xs text-zinc-500 font-bold uppercase mb-1">Evening Coverage</div>
                                <div className="flex items-center gap-2">
                                    <div className="h-2 w-24 bg-zinc-800 rounded-full overflow-hidden">
                                        <div className="h-full bg-amber-500 w-[65%]"></div>
                                    </div>
                                    <span className="text-xs font-mono text-amber-400">65%</span>
                                </div>
                            </div>
                        </div>
                        <div className="flex -space-x-2">
                            {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-900" />)}
                            <div className="w-8 h-8 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-xs text-zinc-500 font-bold">+12</div>
                        </div>
                    </div>

                    {/* Calendar Grid */}
                    <div className="grid grid-cols-7 gap-px bg-white/5 border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
                        {['Mon 21', 'Tue 22', 'Wed 23', 'Thu 24', 'Fri 25', 'Sat 26', 'Sun 27'].map((day, i) => (
                            <div key={i} className="bg-zinc-900/95 backdrop-blur-sm p-3 min-h-[300px] hover:bg-zinc-800/50 transition-colors group">
                                <div className="text-center mb-4 pb-2 border-b border-white/5 group-hover:border-white/10">
                                    <span className={`text-xs font-bold uppercase tracking-wider ${i >= 5 ? 'text-zinc-600' : 'text-zinc-400 group-hover:text-white'}`}>{day}</span>
                                </div>

                                {/* Shifts */}
                                {i < 5 ? (
                                    <div className="space-y-2">
                                        <div className="p-2 rounded-lg bg-indigo-500/10 border border-indigo-500/20 hover:border-indigo-500/50 text-xs cursor-pointer transition-all">
                                            <div className="font-bold text-indigo-300 mb-0.5">Morning</div>
                                            <div className="text-indigo-400/60 text-[10px]">09:00 - 17:00</div>
                                            <div className="mt-1.5 flex items-center gap-1 text-[10px] text-indigo-300/80">
                                                <Users className="w-3 h-3" /> 8/8
                                            </div>
                                        </div>
                                        {i % 2 === 0 && (
                                            <div className="p-2 rounded-lg bg-purple-500/10 border border-purple-500/20 hover:border-purple-500/50 text-xs cursor-pointer transition-all">
                                                <div className="font-bold text-purple-300 mb-0.5">Late Shift</div>
                                                <div className="text-purple-400/60 text-[10px]">12:00 - 20:00</div>
                                                <div className="mt-1.5 flex items-center gap-1 text-[10px] text-purple-300/80">
                                                    <Users className="w-3 h-3" /> 4/6
                                                </div>
                                            </div>
                                        )}
                                        {i === 2 && (
                                            <div className="p-2 rounded-lg bg-amber-500/10 border border-amber-500/20 text-xs flex items-center gap-2">
                                                <AlertCircle className="w-3 h-3 text-amber-500 shrink-0" />
                                                <span className="text-amber-500 font-bold">Short Staffed</span>
                                            </div>
                                        )}
                                    </div>
                                ) : (
                                    <div className="h-full flex flex-col items-center justify-center text-zinc-700 text-xs gap-2 opacity-50">
                                        <div className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center"><Clock className="w-3 h-3" /></div>
                                        No Shifts
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-6">
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 space-y-6">
                        <h3 className="font-bold text-white flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-emerald-400" /> Attendance Today
                        </h3>

                        <div className="relative w-32 h-32 mx-auto">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-zinc-800" />
                                <circle cx="64" cy="64" r="56" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="351.86" strokeDashoffset="35.18" className="text-indigo-500 transition-all duration-1000" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-2xl font-bold text-white">94%</span>
                                <span className="text-[10px] text-zinc-500 uppercase font-bold">Present</span>
                            </div>
                        </div>

                        <div className="space-y-3 pt-4 border-t border-white/5">
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-400">On Time</span>
                                <span className="font-bold text-white">28</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-400">Late</span>
                                <span className="font-bold text-amber-400">2</span>
                            </div>
                            <div className="flex justify-between items-center text-sm">
                                <span className="text-zinc-400">Absent</span>
                                <span className="font-bold text-red-400">1</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
                        <h3 className="font-bold text-white mb-4">Requests</h3>
                        <div className="space-y-3">
                            <div className="p-3 rounded-xl bg-black/40 border border-white/5 flex gap-3 items-start">
                                <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center text-xs font-bold text-zinc-400 shrink-0">JD</div>
                                <div>
                                    <div className="text-xs font-bold text-white">John Doe</div>
                                    <div className="text-[10px] text-zinc-500">Requested Time Off</div>
                                    <div className="text-[10px] text-zinc-400 mt-1 bg-white/5 px-2 py-0.5 rounded inline-block">Nov 24 - Nov 26</div>
                                    <div className="flex gap-2 mt-2">
                                        <button className="text-[10px] font-bold text-emerald-400 hover:text-emerald-300">Approve</button>
                                        <button className="text-[10px] font-bold text-red-400 hover:text-red-300">Deny</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
