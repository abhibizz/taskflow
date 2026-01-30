"use client";

import { useState } from "react";
import { Settings, Bell, Shield, Palette, Save, Sliders, Mail } from "lucide-react";

export default function OrgSettingsPage() {
    const [activeTab, setActiveTab] = useState('general');

    const tabs = [
        { id: 'general', label: 'General', icon: Sliders },
        { id: 'notifications', label: 'Notifications', icon: Bell },
        { id: 'security', label: 'Security', icon: Shield },
        { id: 'branding', label: 'Branding', icon: Palette },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Organization Settings</h1>
                <p className="text-zinc-400">Configure your workspace preferences and policies.</p>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar */}
                <div className="w-full lg:w-64 space-y-2">
                    {tabs.map((tab) => (
                        <button
                            key={tab.id}
                            onClick={() => setActiveTab(tab.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors text-left ${activeTab === tab.id
                                    ? "bg-indigo-600 text-white shadow-lg shadow-indigo-600/20"
                                    : "text-zinc-400 hover:text-white hover:bg-zinc-800"
                                }`}
                        >
                            <tab.icon className="w-4 h-4" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* Content */}
                <div className="flex-1 space-y-6">
                    {activeTab === 'general' && (
                        <div className="bg-zinc-900 border border-white/5 rounded-xl p-8 space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">General Information</h3>
                                <p className="text-sm text-zinc-400">Basic details about your organization.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Organization Name</label>
                                        <input type="text" defaultValue="Acme Corp" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors" />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-zinc-500 uppercase">Support Email</label>
                                        <input type="email" defaultValue="support@acme.com" className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-zinc-500 uppercase">Description</label>
                                    <textarea rows={3} defaultValue="Building the next generation of Coyote-catching devices." className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none" />
                                </div>
                            </div>
                            <div className="pt-4 border-t border-white/5 flex justify-end">
                                <button className="flex items-center gap-2 px-6 py-2.5 bg-white text-black font-bold rounded-lg hover:bg-zinc-200 transition-colors">
                                    <Save className="w-4 h-4" /> Save Changes
                                </button>
                            </div>
                        </div>
                    )}

                    {activeTab === 'notifications' && (
                        <div className="bg-zinc-900 border border-white/5 rounded-xl p-8 space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Notification Preferences</h3>
                                <p className="text-sm text-zinc-400">Control when and how your team is notified.</p>
                            </div>
                            <div className="space-y-4 divide-y divide-white/5">
                                {[
                                    { title: "Task Assignments", desc: "Notify users when they are assigned a new task" },
                                    { title: "Project Milestones", desc: "Alert team when a milestone is reached" },
                                    { title: "Weekly Digest", desc: "Send a summary of activity every Monday" },
                                    { title: "New Comments", desc: "Notify on new comments in followed threads" }
                                ].map((item, i) => (
                                    <div key={i} className="flex items-center justify-between py-4 first:pt-0 last:pb-0">
                                        <div>
                                            <div className="font-medium text-white">{item.title}</div>
                                            <div className="text-sm text-zinc-500">{item.desc}</div>
                                        </div>
                                        <label className="relative inline-flex items-center cursor-pointer">
                                            <input type="checkbox" className="sr-only peer" defaultChecked={i < 3} />
                                            <div className="w-11 h-6 bg-zinc-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-indigo-500 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
                                        </label>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'security' && (
                        <div className="bg-zinc-900 border border-white/5 rounded-xl p-8 space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Security Policies</h3>
                                <p className="text-sm text-zinc-400">Manage access controls and authentication.</p>
                            </div>
                            <div className="space-y-4">
                                <div className="p-4 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-start gap-4">
                                    <Shield className="w-6 h-6 text-indigo-400 shrink-0" />
                                    <div>
                                        <h4 className="font-bold text-indigo-300 mb-1">Two-Factor Authentication (2FA)</h4>
                                        <p className="text-sm text-indigo-400/70 mb-3">Enforce 2FA for all organization members for enhanced security.</p>
                                        <button className="text-xs bg-indigo-500 text-white px-3 py-1.5 rounded font-bold hover:bg-indigo-600 transition-colors">Enable Enforcement</button>
                                    </div>
                                </div>
                                <div className="space-y-4 mt-6">
                                    <div className="flex items-center justify-between">
                                        <span className="text-zinc-300">Session Timeout</span>
                                        <select className="bg-black/40 border border-white/10 rounded px-3 py-1 text-sm text-zinc-300 focus:outline-none">
                                            <option>15 minutes</option>
                                            <option>30 minutes</option>
                                            <option selected>1 hour</option>
                                            <option>4 hours</option>
                                        </select>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-zinc-300">Password Expiry</span>
                                        <select className="bg-black/40 border border-white/10 rounded px-3 py-1 text-sm text-zinc-300 focus:outline-none">
                                            <option>Never</option>
                                            <option>30 days</option>
                                            <option selected>90 days</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'branding' && (
                        <div className="bg-zinc-900 border border-white/5 rounded-xl p-8 space-y-6">
                            <div>
                                <h3 className="text-lg font-bold text-white mb-1">Custom Branding</h3>
                                <p className="text-sm text-zinc-400">Personalize your dashboard appearance.</p>
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div className="h-32 rounded-lg bg-zinc-800 border border-white/10 border-dashed flex flex-col items-center justify-center text-zinc-500 hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                                    <div className="w-12 h-12 bg-zinc-700 rounded-full flex items-center justify-center mb-2">LB</div>
                                    <span className="text-xs font-bold uppercase">Upload Logo</span>
                                </div>
                                <div className="h-32 rounded-lg bg-zinc-800 border border-white/10 border-dashed flex flex-col items-center justify-center text-zinc-500 hover:text-white hover:border-white/30 transition-colors cursor-pointer">
                                    <div className="w-12 h-12 bg-zinc-700 rounded-full flex items-center justify-center mb-2">IC</div>
                                    <span className="text-xs font-bold uppercase">Upload Icon</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 uppercase">Primary Color</label>
                                <div className="flex gap-2">
                                    {['bg-indigo-600', 'bg-blue-600', 'bg-emerald-600', 'bg-purple-600', 'bg-rose-600'].map((color, i) => (
                                        <button key={i} className={`w-8 h-8 rounded-full ${color} ring-2 ring-offset-2 ring-offset-zinc-900 ${i === 0 ? 'ring-white' : 'ring-transparent hover:ring-white/50'}`} />
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
