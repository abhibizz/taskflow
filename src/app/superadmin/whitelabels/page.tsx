import { Building2, Users, DollarSign, Plus, MoreHorizontal, Shield, Globe } from "lucide-react";



export default async function SuperAdminWhiteLabels() {
    const whiteLabels = [
        { id: "1", name: "Agency Pro", slug: "agency-pro", orgs: 24, users: 1420, mrr: 48500, status: "Active", tier: "Pro" },
        { id: "2", name: "Enterprise Solutions", slug: "ent-solutions", orgs: 15, users: 890, mrr: 32000, status: "Active", tier: "Enterprise" },
        { id: "3", name: "Startup Hub", slug: "startup-hub", orgs: 8, users: 245, mrr: 12500, status: "Trial", tier: "Starter" },
    ];

    const totalRevenue = whiteLabels.reduce((sum, wl) => sum + wl.mrr, 0);
    const platformFee = totalRevenue * 0.20;

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">White Label Partners</h1>
                    <p className="text-zinc-400">Manage reseller partners and their branded instances.</p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Partner
                </button>
            </div>

            {/* Platform Revenue */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white shadow-xl shadow-purple-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-purple-100 text-sm uppercase tracking-wide">Platform Revenue</span>
                    </div>
                    <div className="text-4xl font-bold mb-1">${platformFee.toLocaleString()}</div>
                    <div className="text-purple-200 text-sm">20% commission from partners</div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/10 rounded-lg">
                            <Globe className="w-5 h-5 text-indigo-400" />
                        </div>
                        <span className="font-bold text-zinc-400 text-sm uppercase tracking-wide">Active Partners</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{whiteLabels.filter(w => w.status === 'Active').length}</div>
                    <div className="text-zinc-500 text-sm">of {whiteLabels.length} total</div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-500/10 rounded-lg">
                            <Users className="w-5 h-5 text-emerald-400" />
                        </div>
                        <span className="font-bold text-zinc-400 text-sm uppercase tracking-wide">Total End Users</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{whiteLabels.reduce((sum, w) => sum + w.users, 0).toLocaleString()}</div>
                    <div className="text-zinc-500 text-sm">Across all partners</div>
                </div>
            </div>

            {/* Partners Table */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Partner Instances</h3>
                </div>
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                        <tr>
                            <th className="px-6 py-4">Partner</th>
                            <th className="px-6 py-4">Tier</th>
                            <th className="px-6 py-4">Organizations</th>
                            <th className="px-6 py-4">Users</th>
                            <th className="px-6 py-4">MRR</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {whiteLabels.map((wl) => (
                            <tr key={wl.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold">
                                            {wl.name.charAt(0)}
                                        </div>
                                        <div>
                                            <div className="font-bold text-white group-hover:text-indigo-400 transition-colors">{wl.name}</div>
                                            <div className="text-xs text-zinc-500">{wl.slug}.taskflow.com</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${wl.tier === 'Enterprise' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                        wl.tier === 'Pro' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                                            'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                                        }`}>{wl.tier}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <Building2 className="w-4 h-4 text-zinc-500" />
                                        <span className="text-white font-medium">{wl.orgs}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white font-medium">{wl.users.toLocaleString()}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-white font-bold">${wl.mrr.toLocaleString()}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${wl.status === 'Active' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                                        'bg-blue-500/10 text-blue-400 border border-blue-500/20'
                                        }`}>{wl.status}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 text-zinc-500 hover:text-white rounded-lg transition-colors hover:bg-white/10">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div >
    );
}
