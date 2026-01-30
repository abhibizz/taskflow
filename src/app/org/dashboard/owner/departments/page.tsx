"use client";

import { Building2, Users, Plus, MoreHorizontal } from "lucide-react";

export default function OwnerDepartmentsPage() {
    const departments = [
        { name: "Engineering", head: "Alice Chen", members: 12, budget: "$450k", status: "Active" },
        { name: "Product Design", head: "Charlie Day", members: 5, budget: "$150k", status: "Active" },
        { name: "Marketing", head: "Sarah Lee", members: 8, budget: "$200k", status: "Active" },
        { name: "Sales", head: "Mike Ross", members: 15, budget: "$500k", status: "Review" },
        { name: "Customer Support", head: "Unknown", members: 0, budget: "$0", status: "Setup" },
    ];

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Departments</h1>
                    <p className="text-zinc-400">Structure your organization&apos;s hierarchy.</p>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 transition-colors shadow-lg shadow-indigo-600/20">
                    <Plus className="w-4 h-4" /> Add Department
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {departments.map((dept, i) => (
                    <div key={i} className="group p-6 rounded-2xl bg-zinc-900 border border-white/5 hover:border-indigo-500/30 transition-all hover:shadow-2xl hover:shadow-indigo-500/10">
                        <div className="flex justify-between items-start mb-6">
                            <div className="p-3 rounded-lg bg-zinc-800 text-zinc-400 group-hover:bg-indigo-500/10 group-hover:text-indigo-400 transition-colors">
                                <Building2 className="w-6 h-6" />
                            </div>
                            <button className="text-zinc-500 hover:text-white"><MoreHorizontal className="w-5 h-5" /></button>
                        </div>

                        <h3 className="text-xl font-bold text-white mb-1">{dept.name}</h3>
                        <p className="text-sm text-zinc-400 mb-6">Head: <span className="text-white">{dept.head}</span></p>

                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Members</span>
                                <span className="text-white font-medium flex items-center gap-1"><Users className="w-3 h-3" /> {dept.members}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Budget Allocation</span>
                                <span className="text-white font-medium">{dept.budget}</span>
                            </div>
                            <div className="pt-3 border-t border-white/5 flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${dept.status === 'Active' ? 'bg-emerald-500' :
                                    dept.status === 'Review' ? 'bg-amber-500' : 'bg-zinc-500'
                                    }`} />
                                <span className="text-xs font-bold text-zinc-400 uppercase tracking-wider">{dept.status}</span>
                            </div>
                        </div>
                    </div>
                ))}

                {/* Add New Placeholder */}
                <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-black/20 border border-white/5 border-dashed hover:border-white/20 hover:bg-white/5 transition-all text-zinc-500 hover:text-white gap-3 min-h-[260px]">
                    <div className="w-12 h-12 rounded-full bg-zinc-800 flex items-center justify-center">
                        <Plus className="w-6 h-6" />
                    </div>
                    <span className="font-bold">Create New Department</span>
                </button>
            </div>
        </div>
    );
}
