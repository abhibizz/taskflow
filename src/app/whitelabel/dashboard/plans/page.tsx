import { DollarSign, Plus, Edit, Trash2, Users, Zap } from "lucide-react";



export default async function PlansAndPricing() {
    const plans = [
        {
            id: "plan_1",
            name: "Starter",
            price: 29,
            orgs: 8,
            features: ["10 users", "5GB storage", "Basic support", "Email notifications"],
            margin: 65,
            status: "Active"
        },
        {
            id: "plan_2",
            name: "Pro",
            price: 99,
            orgs: 12,
            features: ["50 users", "25GB storage", "Priority support", "Advanced analytics"],
            margin: 70,
            status: "Active"
        },
        {
            id: "plan_3",
            name: "Enterprise",
            price: 299,
            orgs: 4,
            features: ["Unlimited users", "100GB storage", "24/7 support", "Custom integrations"],
            margin: 75,
            status: "Active"
        },
    ];

    const totalRevenue = plans.reduce((sum, plan) => sum + (plan.price * plan.orgs), 0);

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Plans & Pricing</h1>
                    <p className="text-zinc-400">Create and manage custom pricing plans for your clients.</p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Create Plan
                </button>
            </div>

            {/* Revenue Summary */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-600 to-indigo-700 text-white shadow-xl shadow-purple-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-purple-100 text-sm uppercase tracking-wide">Total MRR</span>
                    </div>
                    <div className="text-4xl font-bold mb-1">${totalRevenue.toLocaleString()}</div>
                    <div className="text-purple-200 text-sm">From all plans</div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/10 rounded-lg">
                            <Zap className="w-5 h-5 text-indigo-400" />
                        </div>
                        <span className="font-bold text-zinc-400 text-sm uppercase tracking-wide">Active Plans</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{plans.length}</div>
                    <div className="text-zinc-500 text-sm">Available to clients</div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-500/10 rounded-lg">
                            <Users className="w-5 h-5 text-emerald-400" />
                        </div>
                        <span className="font-bold text-zinc-400 text-sm uppercase tracking-wide">Subscriptions</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">{plans.reduce((sum, p) => sum + p.orgs, 0)}</div>
                    <div className="text-zinc-500 text-sm">Total active</div>
                </div>
            </div>

            {/* Plans Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan) => (
                    <div key={plan.id} className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl hover:border-indigo-500/30 transition-all group">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-2xl font-bold text-white mb-1">{plan.name}</h3>
                                <div className="text-3xl font-bold text-indigo-400">
                                    ${plan.price}
                                    <span className="text-sm text-zinc-500 font-normal">/month</span>
                                </div>
                            </div>
                            <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs font-bold border border-emerald-500/20">
                                {plan.status}
                            </span>
                        </div>

                        <div className="space-y-3 mb-6">
                            {plan.features.map((feature, i) => (
                                <div key={i} className="flex items-center gap-2 text-sm text-zinc-400">
                                    <div className="w-1.5 h-1.5 rounded-full bg-indigo-500" />
                                    {feature}
                                </div>
                            ))}
                        </div>

                        <div className="pt-4 border-t border-white/5 space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Organizations</span>
                                <span className="text-white font-bold">{plan.orgs}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Revenue Margin</span>
                                <span className="text-emerald-400 font-bold">{plan.margin}%</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-500">Monthly Revenue</span>
                                <span className="text-white font-bold">${(plan.price * plan.orgs).toLocaleString()}</span>
                            </div>
                        </div>

                        <div className="flex gap-2 mt-6">
                            <button className="flex-1 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2">
                                <Edit className="w-4 h-4" /> Edit
                            </button>
                            <button className="p-2 bg-zinc-800 hover:bg-red-900/30 text-zinc-400 hover:text-red-400 rounded-lg transition-all">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Plan Comparison */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Plan Comparison Matrix</h3>
                </div>
                <table className="w-full text-sm">
                    <thead className="bg-white/5 text-zinc-400 text-xs uppercase">
                        <tr>
                            <th className="px-6 py-3 text-left">Feature</th>
                            {plans.map(plan => (
                                <th key={plan.id} className="px-6 py-3 text-center">{plan.name}</th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { name: "Max Users", values: ["10", "50", "Unlimited"] },
                            { name: "Storage", values: ["5GB", "25GB", "100GB"] },
                            { name: "Support", values: ["Basic", "Priority", "24/7"] },
                            { name: "Analytics", values: ["Basic", "Advanced", "Custom"] },
                            { name: "API Access", values: ["✗", "✓", "✓"] },
                            { name: "Custom Branding", values: ["✗", "✓", "✓"] },
                        ].map((feature, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 text-white font-medium">{feature.name}</td>
                                {feature.values.map((value, j) => (
                                    <td key={j} className="px-6 py-4 text-center text-zinc-400">{value}</td>
                                ))}
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
