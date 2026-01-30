import { Flag, ToggleLeft, Users, Building2 } from "lucide-react";



export default async function FeatureControls() {
    const features = [
        { id: "feat_1", name: "Advanced Analytics", description: "Detailed analytics and reporting", enabled: true, orgs: 18 },
        { id: "feat_2", name: "API Access", description: "REST API for integrations", enabled: true, orgs: 12 },
        { id: "feat_3", name: "Custom Branding", description: "White label customization", enabled: true, orgs: 24 },
        { id: "feat_4", name: "SSO Integration", description: "Single sign-on support", enabled: false, orgs: 0 },
        { id: "feat_5", name: "Webhooks", description: "Event-driven webhooks", enabled: true, orgs: 8 },
        { id: "feat_6", name: "Export Data", description: "Bulk data export tools", enabled: true, orgs: 15 },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Feature Controls</h1>
                <p className="text-zinc-400">Enable or disable features for your client organizations.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Flag className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Total Features</div>
                            <div className="text-3xl font-bold text-white">{features.length}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <ToggleLeft className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Enabled</div>
                            <div className="text-3xl font-bold text-white">{features.filter(f => f.enabled).length}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                            <Building2 className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Avg Usage</div>
                            <div className="text-3xl font-bold text-white">{Math.round(features.reduce((sum, f) => sum + f.orgs, 0) / features.length)}</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {features.map((feature) => (
                    <div key={feature.id} className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl hover:border-indigo-500/30 transition-all">
                        <div className="flex items-start justify-between mb-4">
                            <div className="flex-1">
                                <h3 className="text-lg font-bold text-white mb-1">{feature.name}</h3>
                                <p className="text-sm text-zinc-400">{feature.description}</p>
                            </div>
                            <label className="relative inline-flex items-center cursor-pointer ml-4">
                                <input type="checkbox" className="sr-only peer" defaultChecked={feature.enabled} />
                                <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500/50 rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                            </label>
                        </div>
                        <div className="flex items-center justify-between pt-4 border-t border-white/5">
                            <div className="flex items-center gap-2 text-sm text-zinc-500">
                                <Users className="w-4 h-4" />
                                <span>{feature.orgs} organizations using</span>
                            </div>
                            <span className={`px-2 py-1 rounded text-xs font-bold ${feature.enabled
                                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                : 'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                                }`}>
                                {feature.enabled ? 'Enabled' : 'Disabled'}
                            </span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
