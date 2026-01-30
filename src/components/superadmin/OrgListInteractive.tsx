"use client";

import {
    Search,
    Filter,
    Download,
    MoreHorizontal,
    Shield,
    Ban,
    CheckCircle
} from "lucide-react";
import { useState } from "react";

interface OrgListInteractiveProps {
    initialOrganizations: any[];
}

export default function OrgListInteractive({ initialOrganizations }: OrgListInteractiveProps) {
    // State
    const [filterOpen, setFilterOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [planFilter, setPlanFilter] = useState("all");

    // Filter Logic
    const filteredOrgs = initialOrganizations.filter(org => {
        // Search
        const matchesSearch =
            org.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            org.slug.toLowerCase().includes(searchQuery.toLowerCase());

        // Status Filter
        const matchesStatus = statusFilter === "all" || org.status.toLowerCase() === statusFilter.toLowerCase();

        // Plan Filter
        const matchesPlan = planFilter === "all" || org.plan?.name.toLowerCase() === planFilter.toLowerCase();

        return matchesSearch && matchesStatus && matchesPlan;
    });

    // CSV Export Logic
    const handleExport = () => {
        const csv = [
            ["Name", "Slug", "Status", "Plan", "Users", "Created Date"],
            ...filteredOrgs.map(o => [
                o.name,
                o.slug,
                o.status,
                o.plan?.name || "N/A",
                o._count?.members || 0,
                new Date(o.createdAt).toLocaleDateString()
            ])
        ]
            .map(row => row.join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `organizations_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="space-y-6">
            {/* Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 justify-between bg-zinc-900 border border-white/5 p-4 rounded-xl">
                <div className="relative flex-1 max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search by name or slug..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                </div>

                <div className="flex gap-2">
                    <button
                        onClick={() => setFilterOpen(true)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-colors ${filterOpen || statusFilter !== 'all' || planFilter !== 'all' ? 'bg-indigo-600/20 text-indigo-300 border border-indigo-500/30' : 'bg-black/20 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Filter className="w-4 h-4" />
                        Filter
                        {(statusFilter !== 'all' || planFilter !== 'all') && <span className="w-1.5 h-1.5 rounded-full bg-indigo-400"></span>}
                    </button>
                    <button
                        onClick={handleExport}
                        className="flex items-center gap-2 px-3 py-2 bg-black/20 border border-white/10 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5"
                    >
                        <Download className="w-4 h-4" /> Export
                    </button>
                </div>
            </div>

            {/* Filter Modal */}
            {filterOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 p-4">
                    <div className="bg-zinc-900 p-6 rounded-xl w-full max-w-sm border border-white/10 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-6">
                            <h3 className="text-lg font-semibold text-white">Filter Organizations</h3>
                            <button onClick={() => setFilterOpen(false)} className="text-zinc-500 hover:text-white">✕</button>
                        </div>

                        <div className="space-y-5">
                            {/* Status Filter */}
                            <div>
                                <label className="text-sm font-medium text-zinc-400 mb-1.5 block">Status</label>
                                <select
                                    className="w-full p-2.5 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none appearance-none"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="all">All Statuses</option>
                                    <option value="active">Active</option>
                                    <option value="suspended">Suspended</option>
                                    <option value="banned">Banned</option>
                                </select>
                            </div>

                            {/* Plan Filter */}
                            <div>
                                <label className="text-sm font-medium text-zinc-400 mb-1.5 block">Subscription Plan</label>
                                <select
                                    className="w-full p-2.5 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none appearance-none"
                                    value={planFilter}
                                    onChange={(e) => setPlanFilter(e.target.value)}
                                >
                                    <option value="all">All Plans</option>
                                    <option value="starter">Starter</option>
                                    <option value="pro">Pro</option>
                                    <option value="enterprise">Enterprise</option>
                                </select>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-6 border-t border-white/5">
                                <button
                                    onClick={() => {
                                        setStatusFilter('all');
                                        setPlanFilter('all');
                                        setFilterOpen(false);
                                    }}
                                    className="px-4 py-2 text-sm text-zinc-400 hover:text-white transition-colors"
                                >
                                    Reset
                                </button>
                                <button
                                    onClick={() => setFilterOpen(false)}
                                    className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all"
                                >
                                    Apply Filters
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Table */}
            <div className="rounded-xl bg-zinc-900 border border-white/5 overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-500 uppercase bg-white/5">
                            <tr>
                                <th className="px-6 py-4">Organization</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Plan & Usage</th>
                                <th className="px-6 py-4">Created</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredOrgs.map((org: any) => (
                                <tr key={org.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="px-6 py-4">
                                        <div>
                                            <a href={`/superadmin/organizations/${org.id}`} className="font-bold text-white text-base hover:text-indigo-400 transition-colors block">
                                                {org.name}
                                            </a>
                                            <div className="text-zinc-500 text-xs font-mono">{org.slug}</div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${org.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' :
                                            org.status === 'Suspended' ? 'bg-orange-500/10 text-orange-500 border-orange-500/20' :
                                                'bg-red-500/10 text-red-500 border-red-500/20'
                                            }`}>
                                            {org.status === 'Active' && <CheckCircle className="w-3 h-3" />}
                                            {org.status === 'Suspended' && <Shield className="w-3 h-3" />}
                                            {org.status === 'Banned' && <Ban className="w-3 h-3" />}
                                            {org.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="space-y-1">
                                            <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${org.plan?.name === 'Enterprise' ? 'bg-purple-500/20 text-purple-400' :
                                                org.plan?.name === 'Pro' ? 'bg-indigo-500/20 text-indigo-400' :
                                                    'bg-zinc-500/20 text-zinc-400'
                                                }`}>
                                                {org.plan?.name}
                                            </span>
                                            <div className="text-xs text-zinc-400">
                                                {org._count?.members || 0} users
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-500">
                                        {new Date(org.createdAt).toLocaleDateString('en-US')}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button className="p-2 text-zinc-500 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {filteredOrgs.length === 0 && (
                    <div className="p-12 text-center text-zinc-500">
                        {searchQuery || statusFilter !== 'all' ? 'No organizations match your filters.' : 'No organizations found.'}
                    </div>
                )}
            </div>

            <div className="flex justify-between items-center text-sm text-zinc-500">
                <p>Showing {filteredOrgs.length} results</p>
                <div className="flex gap-2">
                    <button className="px-3 py-1 bg-white/5 border border-white/10 rounded hover:bg-white/10 disabled:opacity-50" disabled>Previous</button>
                    <button className="px-3 py-1 bg-white/5 border border-white/10 rounded hover:bg-white/10">Next</button>
                </div>
            </div>
        </div>
    );
}
