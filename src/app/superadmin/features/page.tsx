import { Search, Filter, Plus, MoreHorizontal, Flag, GitBranch, Globe, Users, CheckCircle, Smartphone } from "lucide-react";
import { getFeatureFlags } from "@/actions/superadmin";



export default async function FeatureFlagsPage() {
    const flags = await getFeatureFlags();

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Feature Management</h1>
                    <p className="text-zinc-400">Control feature rollouts, A/B tests, and canary releases.</p>
                </div>
                <div className="flex gap-3">
                    <div className="bg-zinc-900 border border-white/5 rounded-lg p-1 flex">
                        <button className="px-3 py-1 bg-white/10 text-white text-xs font-bold rounded shadow-sm">Production</button>
                        <button className="px-3 py-1 text-zinc-500 hover:text-white text-xs font-bold rounded transition-colors">Staging</button>
                        <button className="px-3 py-1 text-zinc-500 hover:text-white text-xs font-bold rounded transition-colors">Dev</button>
                    </div>
                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                        <Plus className="w-4 h-4" /> Create Flag
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatusWidget title="Active Flags" value="12" icon={Flag} color="emerald" />
                <StatusWidget title="Stale Flags" value="3" icon={GitBranch} color="orange" />
                <StatusWidget title="Global Evaluations" value="1.2M" icon={Globe} color="blue" />
            </div>

            <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden shadow-xl">
                <div className="p-4 border-b border-white/5 bg-zinc-900/50 backdrop-blur flex justify-between items-center">
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input className="w-full bg-black/40 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50" placeholder="Search keys..." />
                    </div>
                    <button className="text-zinc-400 hover:text-white flex items-center gap-1 text-xs font-bold uppercase tracking-wider">
                        <Filter className="w-3 h-3" /> Filter
                    </button>
                </div>

                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                        <tr>
                            <th className="px-6 py-4">Flag Key & Description</th>
                            <th className="px-6 py-4">Environment Status</th>
                            <th className="px-6 py-4">Targeting</th>
                            <th className="px-6 py-4">Rollout</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {flags.map((flag: any) => (
                            <tr key={flag.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-4">
                                        <div className={`p-2 rounded-lg ${flag.isEnabled ? 'bg-indigo-500/10 text-indigo-400' : 'bg-zinc-800 text-zinc-500'}`}>
                                            <Flag className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <div className="font-mono text-sm font-bold text-white mb-0.5">{flag.key}</div>
                                            <div className="text-xs text-zinc-500 max-w-xs truncate">{flag.description}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <div className={`w-10 h-6 rounded-full relative transition-colors ${flag.isEnabled ? 'bg-emerald-500' : 'bg-zinc-700'}`}>
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${flag.isEnabled ? 'left-5' : 'left-1'}`} />
                                        </div>
                                        <span className={`text-xs font-bold uppercase ${flag.isEnabled ? 'text-emerald-400' : 'text-zinc-500'}`}>{flag.isEnabled ? 'ON' : 'OFF'}</span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-2">
                                        <span className="px-2 py-1 rounded border border-white/10 text-[10px] font-bold text-zinc-300 bg-white/5 flex items-center gap-1">
                                            {flag.scope === 'Global' ? <Globe className="w-3 h-3" /> : flag.scope === 'Beta' ? <Users className="w-3 h-3" /> : <Smartphone className="w-3 h-3" />}
                                            {flag.scope}
                                        </span>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="flex-1 w-24 h-2 bg-zinc-800 rounded-full overflow-hidden">
                                            <div
                                                className={`h-full ${flag.isEnabled ? 'bg-indigo-500' : 'bg-zinc-600'}`}
                                                style={{ width: `${flag.rolloutPercent}%` }}
                                            />
                                        </div>
                                        <span className="text-xs font-mono text-zinc-400 w-8 text-right">{flag.rolloutPercent}%</span>
                                    </div>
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
        </div>
    );
}

function StatusWidget({ title, value, icon: Icon, color }: any) {
    return (
        <div className="p-5 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-between hover:border-indigo-500/20 transition-all">
            <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg bg-${color}-500/10 text-${color}-500`}>
                    <Icon className="w-5 h-5" />
                </div>
                <div>
                    <div className="text-xs text-zinc-500 font-bold uppercase tracking-wider">{title}</div>
                    <div className="text-xl font-bold text-white">{value}</div>
                </div>
            </div>
        </div>
    );
}
