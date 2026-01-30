import { Palette, Globe, Mail, Code, Eye, Save } from "lucide-react";



export default async function WhiteLabelBranding() {
    return (
        <div className="p-8 space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Brand Customization</h1>
                    <p className="text-zinc-400">Customize your white label instance appearance and branding.</p>
                </div>
                <div className="flex gap-3">
                    <button className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm font-bold border border-white/10 transition-all flex items-center gap-2">
                        <Eye className="w-4 h-4" /> Preview
                    </button>
                    <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                        <Save className="w-4 h-4" /> Save Changes
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Settings Panel */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Visual Branding */}
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Palette className="w-5 h-5 text-indigo-400" /> Visual Branding
                        </h3>
                        <div className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Logo URL</label>
                                    <input
                                        type="text"
                                        placeholder="https://example.com/logo.png"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Favicon URL</label>
                                    <input
                                        type="text"
                                        placeholder="https://example.com/favicon.ico"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Primary Color</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="color"
                                            defaultValue="#6366f1"
                                            className="w-12 h-10 rounded-lg cursor-pointer bg-zinc-800 border border-white/10"
                                        />
                                        <input
                                            type="text"
                                            defaultValue="#6366f1"
                                            className="flex-1 bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Secondary Color</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="color"
                                            defaultValue="#8b5cf6"
                                            className="w-12 h-10 rounded-lg cursor-pointer bg-zinc-800 border border-white/10"
                                        />
                                        <input
                                            type="text"
                                            defaultValue="#8b5cf6"
                                            className="flex-1 bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Accent Color</label>
                                    <div className="flex gap-2">
                                        <input
                                            type="color"
                                            defaultValue="#10b981"
                                            className="w-12 h-10 rounded-lg cursor-pointer bg-zinc-800 border border-white/10"
                                        />
                                        <input
                                            type="text"
                                            defaultValue="#10b981"
                                            className="flex-1 bg-zinc-800 border border-white/10 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Domain & Email */}
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Globe className="w-5 h-5 text-emerald-400" /> Domain & Email Settings
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2">Custom Domain</label>
                                <input
                                    type="text"
                                    placeholder="app.yourbrand.com"
                                    className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                />
                                <p className="text-xs text-zinc-500 mt-1.5">Point your domain CNAME to: partner.taskflow.com</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Email From Name</label>
                                    <input
                                        type="text"
                                        placeholder="Your Brand"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-zinc-400 mb-2">Email From Address</label>
                                    <input
                                        type="email"
                                        placeholder="noreply@yourbrand.com"
                                        className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Advanced Customization */}
                    <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                        <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                            <Code className="w-5 h-5 text-purple-400" /> Advanced Customization
                        </h3>
                        <div className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-zinc-400 mb-2">Custom CSS</label>
                                <textarea
                                    rows={6}
                                    placeholder="/* Add your custom CSS here */"
                                    className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white font-mono text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Preview Panel */}
                <div className="lg:col-span-1">
                    <div className="sticky top-6 p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl">
                        <h3 className="text-lg font-bold text-white mb-4">Live Preview</h3>
                        <div className="space-y-4">
                            <div className="p-4 rounded-lg bg-zinc-800 border border-white/5">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">
                                        YB
                                    </div>
                                    <div>
                                        <div className="font-bold text-white">Your Brand</div>
                                        <div className="text-xs text-zinc-500">app.yourbrand.com</div>
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <div className="h-2 bg-indigo-600 rounded-full w-3/4" />
                                    <div className="h-2 bg-purple-600 rounded-full w-1/2" />
                                    <div className="h-2 bg-emerald-600 rounded-full w-2/3" />
                                </div>
                            </div>
                            <div className="text-xs text-zinc-500 p-3 bg-zinc-800/50 rounded-lg border border-white/5">
                                <strong className="text-zinc-400">Note:</strong> Changes will be reflected across all your client organizations after saving.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
