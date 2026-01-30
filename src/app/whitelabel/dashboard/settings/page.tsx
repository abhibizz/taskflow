import { Settings as SettingsIcon, Globe, FileText, Zap, Database } from "lucide-react";



export default async function Settings() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">System Settings</h1>
                <p className="text-zinc-400">Configure your white label platform settings.</p>
            </div>

            {/* Settings Sections */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* General Settings */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/10 rounded-lg">
                            <SettingsIcon className="w-5 h-5 text-indigo-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white">General Settings</h3>
                    </div>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Partner Name</label>
                            <input
                                type="text"
                                defaultValue="TaskFlow Pro"
                                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Support Email</label>
                            <input
                                type="email"
                                defaultValue="support@partner.com"
                                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                            />
                        </div>
                    </div>
                </div>

                {/* Domain Settings */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-emerald-500/10 rounded-lg">
                            <Globe className="w-5 h-5 text-emerald-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white">Domain Settings</h3>
                    </div>
                    <div className="space-y-3">
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">Primary Domain</label>
                            <input
                                type="text"
                                defaultValue="partner.taskflow.com"
                                className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-zinc-400 mb-2">SSL Certificate</label>
                            <div className="flex items-center gap-2">
                                <span className="bg-emerald-500/10 text-emerald-400 px-3 py-2 rounded-lg text-sm font-bold border border-emerald-500/20 flex-1">
                                    ✓ Active
                                </span>
                                <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-bold transition-all">
                                    Renew
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Legal & Compliance */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-purple-500/10 rounded-lg">
                            <FileText className="w-5 h-5 text-purple-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white">Legal & Compliance</h3>
                    </div>
                    <div className="space-y-2">
                        <button className="w-full text-left px-4 py-3 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all">
                            Terms of Service
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all">
                            Privacy Policy
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all">
                            GDPR Settings
                        </button>
                    </div>
                </div>

                {/* API & Integrations */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <Zap className="w-5 h-5 text-blue-400" />
                        </div>
                        <h3 className="text-lg font-bold text-white">API & Integrations</h3>
                    </div>
                    <div className="space-y-2">
                        <button className="w-full text-left px-4 py-3 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all">
                            API Keys
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all">
                            Webhooks
                        </button>
                        <button className="w-full text-left px-4 py-3 bg-zinc-800/50 hover:bg-zinc-800 border border-white/5 rounded-lg text-sm text-zinc-300 transition-all">
                            OAuth Apps
                        </button>
                    </div>
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end">
                <button className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold shadow-lg shadow-indigo-600/20 transition-all">
                    Save Changes
                </button>
            </div>
        </div>
    );
}
