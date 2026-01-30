import { Building2, Users, Search, Filter, Plus, MoreHorizontal, TrendingUp, Eye, Trash2, Ban } from "lucide-react";
import Link from "next/link";



export default async function OrganizationsList() {
    const organizations = [
        { id: "org_1", name: "Acme Corp", users: 142, plan: "Enterprise", status: "Active", mrr: 2400, growth: "+12%", storage: "45GB", created: "2025-01-15" },
        { id: "org_2", name: "TechStart Inc", users: 28, plan: "Pro", status: "Active", mrr: 890, growth: "+8%", storage: "12GB", created: "2025-02-20" },
        { id: "org_3", name: "Design Studio", users: 15, plan: "Starter", status: "Trial", mrr: 0, growth: "N/A", storage: "3GB", created: "2026-01-10" },
        { id: "org_4", name: "Global Solutions", users: 89, plan: "Pro", status: "Active", mrr: 1200, growth: "+15%", storage: "28GB", created: "2025-03-05" },
        { id: "org_5", name: "Innovation Labs", users: 52, plan: "Enterprise", status: "Active", mrr: 1800, growth: "+22%", storage: "38GB", created: "2025-04-12" },
        { id: "org_6", name: "Creative Agency", users: 34, plan: "Pro", status: "Suspended", mrr: 0, growth: "-", storage: "15GB", created: "2025-05-18" },
    ];

    const totalMRR = organizations.filter(o => o.status === 'Active').reduce((sum, org) => sum + org.mrr, 0);
    const totalUsers = organizations.reduce((sum, org) => sum + org.users, 0);
    const activeOrgs = organizations.filter(o => o.status === 'Active').length;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Client Organizations</h1>
                    <p className="text-zinc-400">Manage all your client organizations and their subscriptions.</p>
                </div>
                <Link
                    href="/whitelabel/dashboard/organizations/create"
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" /> Create Organization
                </Link>
            </div>

            {/* Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Total Organizations</div>
                            <div className="text-3xl font-bold text-white">{organizations.length}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Total Users</div>
                            <div className="text-3xl font-bold text-white">{totalUsers.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                            <TrendingUp className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Total MRR</div>
                            <div className="text-3xl font-bold text-white">${totalMRR.toLocaleString()}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Active Orgs</div>
                            <div className="text-3xl font-bold text-white">{activeOrgs}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Organizations Table */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-white/5 bg-zinc-900/50 backdrop-blur flex justify-between items-center">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                            className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50"
                            placeholder="Search organizations..."
                        />
                    </div>
                    <div className="flex gap-2">
                        <button className="text-zinc-400 hover:text-white flex items-center gap-1 px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold uppercase tracking-wider transition-all">
                            <Filter className="w-3 h-3" /> Filter
                        </button>
                        <button className="text-zinc-400 hover:text-white px-3 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-bold uppercase tracking-wider transition-all">
                            Export
                        </button>
                    </div>
                </div>

                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                        <tr>
                            <th className="px-6 py-4">Organization</th>
                            <th className="px-6 py-4">Users</th>
                            <th className="px-6 py-4">Plan</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">MRR</th>
                            <th className="px-6 py-4">Storage</th>
                            <th className="px-6 py-4">Created</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {organizations.map((org) => (
                            <tr key={org.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">
                                            {org.name.charAt(0)}
                                        </div>
                                        <div>
                                            <Link
                                                href={`/whitelabel/dashboard/organizations/${org.id}/overview`}
                                                className="font-bold text-white group-hover:text-indigo-400 transition-colors"
                                            >
                                                {org.name}
                                            </Link>
                                            <div className="text-xs text-zinc-500">{org.id}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <Users className="w-4 h-4 text-zinc-500" />
                                        <span className="text-white font-medium">{org.users}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${org.plan === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                            org.plan === 'Pro' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                                                'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                                        }`}>{org.plan}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${org.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                            org.status === 'Trial' ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' :
                                                'bg-red-500/10 text-red-400 border border-red-500/20'
                                        }`}>{org.status}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white font-bold">${org.mrr.toLocaleString()}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 text-sm">{org.storage}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 text-sm">{org.created}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center justify-end gap-2">
                                        <Link
                                            href={`/whitelabel/dashboard/organizations/${org.id}/overview`}
                                            className="p-2 text-zinc-500 hover:text-indigo-400 rounded-lg transition-colors hover:bg-white/10"
                                            title="View Details"
                                        >
                                            <Eye className="w-4 h-4" />
                                        </Link>
                                        <button className="p-2 text-zinc-500 hover:text-yellow-400 rounded-lg transition-colors hover:bg-white/10" title="Suspend">
                                            <Ban className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-zinc-500 hover:text-red-400 rounded-lg transition-colors hover:bg-white/10" title="Delete">
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                        <button className="p-2 text-zinc-500 hover:text-white rounded-lg transition-colors hover:bg-white/10">
                                            <MoreHorizontal className="w-4 h-4" />
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
