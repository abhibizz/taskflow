import { Building2, ArrowLeft } from "lucide-react";
import Link from "next/link";



export default async function CreateOrganization() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center gap-4">
                <Link
                    href="/whitelabel/dashboard/organizations/list"
                    className="p-2 rounded-lg bg-zinc-900 border border-white/10 hover:bg-zinc-800 transition-all"
                >
                    <ArrowLeft className="w-5 h-5 text-zinc-400" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-1">Create New Organization</h1>
                    <p className="text-zinc-400">Set up a new client organization with custom settings.</p>
                </div>
            </div>

            <div className="max-w-3xl">
                <div className="p-8 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <form className="space-y-6">
                        {/* Basic Information */}
                        <div>
                            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                                <Building2 className="w-5 h-5 text-indigo-400" />
                                Basic Information
                            </h3>
                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Organization Name *</label>
                                    <input
                                        type="text"
                                        placeholder="e.g., Acme Corporation"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Slug *</label>
                                    <input
                                        type="text"
                                        placeholder="acme-corp"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        required
                                    />
                                    <p className="text-xs text-zinc-500 mt-1.5">Used for URL: acme-corp.yourdomain.com</p>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-2">Contact Email</label>
                                        <input
                                            type="email"
                                            placeholder="admin@acme.com"
                                            className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-zinc-400 mb-2">Phone</label>
                                        <input
                                            type="tel"
                                            placeholder="+1 (555) 123-4567"
                                            className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Plan Selection */}
                        <div className="pt-6 border-t border-white/5">
                            <h3 className="text-lg font-bold text-white mb-4">Subscription Plan</h3>
                            <div className="grid grid-cols-3 gap-4">
                                {['Starter', 'Pro', 'Enterprise'].map((plan) => (
                                    <label key={plan} className="relative cursor-pointer">
                                        <input type="radio" name="plan" value={plan} className="peer sr-only" />
                                        <div className="p-4 rounded-xl bg-zinc-800/50 border-2 border-white/5 peer-checked:border-indigo-500 peer-checked:bg-indigo-500/10 transition-all hover:border-white/10">
                                            <div className="font-bold text-white mb-1">{plan}</div>
                                            <div className="text-xs text-zinc-500">
                                                {plan === 'Starter' && '10 users, 5GB'}
                                                {plan === 'Pro' && '50 users, 25GB'}
                                                {plan === 'Enterprise' && 'Unlimited'}
                                            </div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>

                        {/* Limits */}
                        <div className="pt-6 border-t border-white/5">
                            <h3 className="text-lg font-bold text-white mb-4">Usage Limits</h3>
                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Max Users</label>
                                    <input
                                        type="number"
                                        placeholder="50"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Max Projects</label>
                                    <input
                                        type="number"
                                        placeholder="100"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Storage (GB)</label>
                                    <input
                                        type="number"
                                        placeholder="25"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="pt-6 border-t border-white/5 flex gap-3">
                            <button
                                type="submit"
                                className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold shadow-lg shadow-indigo-600/20 transition-all"
                            >
                                Create Organization
                            </button>
                            <Link
                                href="/whitelabel/dashboard/organizations/list"
                                className="px-6 py-3 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg font-bold transition-all"
                            >
                                Cancel
                            </Link>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}
