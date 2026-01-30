import { DollarSign, TrendingUp, CreditCard, Download, Calendar } from "lucide-react";



export default async function WhiteLabelBilling() {
    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Billing & Revenue</h1>
                <p className="text-zinc-400">Track your revenue, commissions, and subscription details.</p>
            </div>

            {/* Revenue Overview */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-xl shadow-indigo-500/20">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
                            <DollarSign className="w-5 h-5" />
                        </div>
                        <span className="font-bold text-indigo-100 text-sm uppercase tracking-wide">Total MRR</span>
                    </div>
                    <div className="text-4xl font-bold mb-1">$48,500</div>
                    <div className="text-indigo-200 text-sm">+$8,200 this month</div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-500/10 rounded-lg">
                            <TrendingUp className="w-5 h-5 text-emerald-400" />
                        </div>
                        <span className="font-bold text-zinc-400 text-sm uppercase tracking-wide">Platform Fee (20%)</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">$9,700</div>
                    <div className="text-zinc-500 text-sm">Due to TaskFlow</div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                            <DollarSign className="w-5 h-5 text-purple-400" />
                        </div>
                        <span className="font-bold text-zinc-400 text-sm uppercase tracking-wide">Your Revenue</span>
                    </div>
                    <div className="text-3xl font-bold text-white mb-1">$38,800</div>
                    <div className="text-zinc-500 text-sm">After platform fee</div>
                </div>
            </div>

            {/* Subscription Details */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <h3 className="text-lg font-bold text-white mb-6">Your Subscription</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-4 rounded-lg bg-zinc-800/50 border border-white/5">
                            <span className="text-zinc-400">Current Plan</span>
                            <span className="font-bold text-white">Pro Tier</span>
                        </div>
                        <div className="flex justify-between items-center p-4 rounded-lg bg-zinc-800/50 border border-white/5">
                            <span className="text-zinc-400">Monthly Fee</span>
                            <span className="font-bold text-white">$299/month</span>
                        </div>
                        <div className="flex justify-between items-center p-4 rounded-lg bg-zinc-800/50 border border-white/5">
                            <span className="text-zinc-400">Max Organizations</span>
                            <span className="font-bold text-white">50</span>
                        </div>
                        <div className="flex justify-between items-center p-4 rounded-lg bg-zinc-800/50 border border-white/5">
                            <span className="text-zinc-400">Max Users</span>
                            <span className="font-bold text-white">2,000</span>
                        </div>
                        <button className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold shadow-lg shadow-indigo-600/20 transition-all">
                            Upgrade to Enterprise
                        </button>
                    </div>
                </div>

                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <h3 className="text-lg font-bold text-white mb-6">Payment Method</h3>
                    <div className="space-y-4">
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-zinc-800/50 border border-white/5">
                            <CreditCard className="w-8 h-8 text-zinc-400" />
                            <div>
                                <div className="text-white font-medium">•••• •••• •••• 4242</div>
                                <div className="text-xs text-zinc-500">Expires 12/28</div>
                            </div>
                        </div>
                        <button className="text-indigo-400 text-sm font-medium hover:text-indigo-300">
                            Update Payment Method
                        </button>
                    </div>

                    <div className="mt-6 p-4 rounded-lg bg-zinc-800/30 border border-white/5">
                        <div className="flex items-center gap-2 mb-2">
                            <Calendar className="w-4 h-4 text-zinc-400" />
                            <span className="text-sm font-bold text-zinc-400">Next Billing Date</span>
                        </div>
                        <div className="text-white font-bold">February 1, 2026</div>
                        <div className="text-xs text-zinc-500 mt-1">Amount: $299.00</div>
                    </div>
                </div>
            </div>

            {/* Invoice History */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Invoice History</h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-zinc-400 text-xs uppercase">
                        <tr>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Description</th>
                            <th className="px-6 py-3">Amount</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Invoice</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { date: "Jan 01, 2026", desc: "Pro Plan - January", amount: "$299.00", status: "Paid" },
                            { date: "Dec 01, 2025", desc: "Pro Plan - December", amount: "$299.00", status: "Paid" },
                            { date: "Nov 01, 2025", desc: "Pro Plan - November", amount: "$299.00", status: "Paid" },
                        ].map((inv, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 text-zinc-300 text-sm">{inv.date}</td>
                                <td className="px-6 py-4 text-white">{inv.desc}</td>
                                <td className="px-6 py-4 text-white font-medium">{inv.amount}</td>
                                <td className="px-6 py-4">
                                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs font-bold border border-emerald-500/20">
                                        {inv.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="text-zinc-400 hover:text-white transition-colors">
                                        <Download className="w-4 h-4" />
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
