"use client";

import { useState } from "react";
import {
    Key,
    Webhook,
    Plus,
    Copy,
    Trash2,
    Eye,
    EyeOff,
    CheckCircle,
    AlertCircle,
    RotateCcw
} from "lucide-react";

export default function DevelopersPage() {
    const [activeTab, setActiveTab] = useState("keys");
    const [keys, setKeys] = useState([
        { id: 1, name: "Production Key", prefix: "sk_live_...", lastUsed: "2 mins ago", created: "Oct 24, 2025" },
        { id: 2, name: "Test Key", prefix: "sk_test_...", lastUsed: "1 day ago", created: "Oct 25, 2025" }
    ]);
    const [webhooks, setWebhooks] = useState([
        { id: 1, url: "https://api.myapp.com/webhooks", events: ["user.created", "org.updated"], status: "Healthy" }
    ]);
    const [showKey, setShowKey] = useState<number | null>(null);

    return (
        <div className="space-y-8 p-8">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Developers & API</h1>
                    <p className="text-zinc-400">Manage API keys and webhook integrations.</p>
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setActiveTab("keys")}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "keys" ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
                    >
                        API Keys
                    </button>
                    <button
                        onClick={() => setActiveTab("webhooks")}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${activeTab === "webhooks" ? "bg-white text-black" : "text-zinc-400 hover:text-white"}`}
                    >
                        Webhooks
                    </button>
                </div>
            </div>

            {/* API Keys Section */}
            {activeTab === "keys" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex justify-end">
                        <button className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                            <Plus className="w-4 h-4" /> Create New Key
                        </button>
                    </div>

                    <div className="space-y-4">
                        {keys.map((key) => (
                            <div key={key.id} className="p-6 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="p-3 rounded-lg bg-indigo-500/10 text-indigo-400">
                                        <Key className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-white flex items-center gap-3">
                                            {key.name}
                                            <span className="text-xs font-normal text-zinc-500 bg-white/5 px-2 py-0.5 rounded">
                                                {key.lastUsed}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-2 mt-1">
                                            <span className="font-mono text-sm text-zinc-400">
                                                {showKey === key.id ? "sk_live_51M3xxx928340234802348" : key.prefix}
                                            </span>
                                            <button
                                                onClick={() => setShowKey(showKey === key.id ? null : key.id)}
                                                className="text-zinc-500 hover:text-white"
                                            >
                                                {showKey === key.id ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                                            </button>
                                            <button className="text-zinc-500 hover:text-white">
                                                <Copy className="w-3 h-3" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="text-sm text-zinc-500">Created {key.created}</div>
                                    <button className="p-2 text-zinc-400 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors">
                                        <Trash2 className="w-5 h-5" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-200 text-sm flex gap-3">
                        <AlertCircle className="w-5 h-5 shrink-0" />
                        <div>
                            <strong>Security Note:</strong> API keys allow full access to your organization&apos;s data. Keep them secure and rotate them regularly.
                        </div>
                    </div>
                </div>
            )}

            {/* Webhooks Section */}
            {activeTab === "webhooks" && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                    <div className="flex justify-end">
                        <button className="flex items-center gap-2 bg-pink-600 hover:bg-pink-500 text-white px-4 py-2 rounded-lg font-medium transition-colors">
                            <Plus className="w-4 h-4" /> Add Endpoint
                        </button>
                    </div>

                    <div className="space-y-4">
                        {webhooks.map((hook) => (
                            <div key={hook.id} className="rounded-xl bg-zinc-900 border border-white/5 overflow-hidden">
                                <div className="p-6 flex items-center justify-between border-b border-white/5">
                                    <div className="flex items-center gap-4">
                                        <div className="p-3 rounded-lg bg-pink-500/10 text-pink-400">
                                            <Webhook className="w-6 h-6" />
                                        </div>
                                        <div>
                                            <div className="font-bold text-white mb-1">{hook.url}</div>
                                            <div className="flex gap-2">
                                                {hook.events.map(event => (
                                                    <span key={event} className="text-xs bg-white/5 text-zinc-400 px-2 py-0.5 rounded border border-white/5">
                                                        {event}
                                                    </span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <span className="flex items-center gap-2 text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full text-xs font-bold">
                                            <CheckCircle className="w-3 h-3" /> Healthy
                                        </span>
                                        <button className="text-zinc-500 hover:text-white">
                                            <MoreHorizontal />
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-black/20 p-4">
                                    <h4 className="text-xs font-bold text-zinc-500 uppercase mb-3">Recent Deliveries</h4>
                                    <div className="space-y-2">
                                        {[200, 200, 404, 200].map((status, i) => (
                                            <div key={i} className="flex items-center justify-between text-sm">
                                                <div className="flex items-center gap-3">
                                                    <span className={`w-2 h-2 rounded-full ${status === 200 ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                                                    <span className="font-mono text-zinc-300">evt_1M4...</span>
                                                </div>
                                                <div className="flex items-center gap-4">
                                                    <span className="text-zinc-500">Oct 26, 12:0{i} PM</span>
                                                    <span className={`font-mono text-xs px-2 py-0.5 rounded ${status === 200 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                                                        }`}>
                                                        {status} OK
                                                    </span>
                                                    <button className="text-zinc-500 hover:text-white">
                                                        <RotateCcw className="w-3 h-3" />
                                                    </button>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}

function MoreHorizontal(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="1" />
            <circle cx="19" cy="12" r="1" />
            <circle cx="5" cy="12" r="1" />
        </svg>
    )
}
