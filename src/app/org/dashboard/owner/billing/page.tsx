import { CreditCard, CheckCircle, Download } from "lucide-react";

export default function OrgBillingPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Billing & Subscription</h1>
                <p className="text-zinc-400">Manage your organization&apos;s plan and payment details.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Current Plan */}
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                    <h3 className="text-lg font-semibold text-white mb-1">Current Plan</h3>
                    <div className="text-3xl font-bold text-white mb-4">Professional <span className="text-sm font-normal text-zinc-500">/ month</span></div>

                    <ul className="space-y-3 mb-6">
                        {["Unlimited Users", "Advanced Analytics", "Priority Support", "1TB Storage"].map((feature, i) => (
                            <li key={i} className="flex items-center gap-2 text-sm text-zinc-300">
                                <CheckCircle className="w-4 h-4 text-emerald-500" /> {feature}
                            </li>
                        ))}
                    </ul>

                    <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-lg transition-colors">
                        Upgrade Plan
                    </button>
                </div>

                {/* Payment Method */}
                <div className="p-6 rounded-xl bg-zinc-900 border border-white/5 flex flex-col justify-between">
                    <div>
                        <h3 className="text-lg font-semibold text-white mb-4">Payment Method</h3>
                        <div className="flex items-center gap-4 p-4 rounded-lg bg-black/50 border border-white/5 mb-4">
                            <CreditCard className="w-8 h-8 text-zinc-400" />
                            <div>
                                <div className="text-white font-medium">•••• •••• •••• 4242</div>
                                <div className="text-xs text-zinc-500">Expires 12/28</div>
                            </div>
                        </div>
                    </div>
                    <button className="text-indigo-400 text-sm font-medium hover:text-indigo-300 self-start">
                        Update Payment Method
                    </button>
                </div>
            </div>

            {/* Invoices */}
            <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Invoice History</h3>
                </div>
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-zinc-400 text-xs uppercase">
                        <tr>
                            <th className="px-6 py-3">Date</th>
                            <th className="px-6 py-3">Amount</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Invoice</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { date: "Oct 01, 2025", amount: "$49.00", status: "Paid" },
                            { date: "Sep 01, 2025", amount: "$49.00", status: "Paid" },
                            { date: "Aug 01, 2025", amount: "$49.00", status: "Paid" },
                        ].map((inv, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4 text-zinc-300 text-sm">{inv.date}</td>
                                <td className="px-6 py-4 text-white font-medium">{inv.amount}</td>
                                <td className="px-6 py-4">
                                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs font-bold">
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
