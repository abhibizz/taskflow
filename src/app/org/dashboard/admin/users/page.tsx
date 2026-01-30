"use client";

import OrgUserList from "@/components/org/OrgUserList";
import { Users, Filter, Download } from "lucide-react";

export default function AdminStaffPage() {
    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Staff Management</h1>
                    <p className="text-zinc-400">Oversee employee performance, roles, and workload.</p>
                </div>
                <div className="flex gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-800 text-white hover:bg-zinc-700 transition-colors border border-white/5">
                        <Filter className="w-4 h-4" /> Filter
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors">
                        <Download className="w-4 h-4" /> Export Report
                    </button>
                </div>
            </div>

            {/* Performance Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="text-sm text-zinc-400 mb-2">Avg. Productivity Score</div>
                    <div className="text-3xl font-bold text-white">94.2%</div>
                    <div className="text-xs text-emerald-400 mt-1">+1.5% from last week</div>
                </div>
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="text-sm text-zinc-400 mb-2">Task Completion Rate</div>
                    <div className="text-3xl font-bold text-white">88%</div>
                    <div className="text-xs text-zinc-500 mt-1">On par with average</div>
                </div>
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <div className="text-sm text-zinc-400 mb-2">Active Staff</div>
                    <div className="text-3xl font-bold text-white">24/30</div>
                    <div className="text-xs text-indigo-400 mt-1">80% Online now</div>
                </div>
            </div>

            {/* Reuse User List Component but wrapped in Admin context */}
            <OrgUserList />
        </div>
    );
}
