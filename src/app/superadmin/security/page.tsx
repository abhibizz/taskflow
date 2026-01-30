"use client";

import { Shield, Lock, Eye, AlertTriangle, FileText, Search, Download, Globe, Activity, CheckCircle, Smartphone } from "lucide-react";

export default function SecurityPage() {
    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Security Operation Center</h1>
                    <p className="text-zinc-400">Global threat monitoring and policy enforcement.</p>
                </div>
                <div className="flex gap-3">
                    <span className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        System Secure
                    </span>
                    <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white transition-colors text-sm">
                        Export Logs
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatusCard title="Threat Level" value="Low" icon={Shield} color="emerald" desc="No anomalies detected" />
                <StatusCard title="2FA Adoption" value="94%" icon={Smartphone} color="blue" desc="Across all admins" />
                <StatusCard title="Active Sessions" value="12,450" icon={Globe} color="indigo" desc="Globally distributed" />
                <StatusCard title="Failed Logins" value="23" icon={AlertTriangle} color="orange" desc="Last 24 hours" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Live Threat Map Simulation */}
                <div className="lg:col-span-2 p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-xl relative overflow-hidden group">
                    <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-5"></div>
                    <div className="flex justify-between items-center mb-8 relative z-10">
                        <h3 className="font-bold text-lg text-white flex items-center gap-2"><Globe className="w-5 h-5 text-indigo-400" /> Live Traffic Map</h3>
                        <div className="flex gap-2">
                            <div className="flex items-center gap-1.5 text-xs text-zinc-400"><div className="w-2 h-2 rounded-full bg-emerald-500" /> Normal</div>
                            <div className="flex items-center gap-1.5 text-xs text-zinc-400"><div className="w-2 h-2 rounded-full bg-orange-500" /> Suspicious</div>
                        </div>
                    </div>

                    {/* Abstract Map Visualization */}
                    <div className="h-[300px] w-full flex items-center justify-center relative bg-black/40 rounded-xl border border-white/5">
                        <div className="absolute w-[80%] h-[80%] border border-indigo-500/10 rounded-full animate-pulse"></div>
                        <div className="absolute w-[60%] h-[60%] border border-indigo-500/20 rounded-full"></div>
                        <div className="absolute w-[40%] h-[40%] border border-indigo-500/30 rounded-full"></div>
                        <div className="text-zinc-600 font-mono text-xs">Waiting for Mapbox API... (Visual Simulation)</div>

                        {/* Simulation Dots */}
                        <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-ping"></div>
                        <div className="absolute bottom-1/3 right-1/4 w-2 h-2 bg-emerald-500 rounded-full shadow-[0_0_10px_rgba(16,185,129,0.8)] animate-pulse"></div>
                        <div className="absolute top-1/2 right-1/3 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_rgba(249,115,22,0.8)] animate-[bounce_2s_infinite]"></div>
                    </div>
                </div>

                {/* Security Policies */}
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
                    <h3 className="font-bold text-lg text-white mb-6 flex items-center gap-2"><Lock className="w-5 h-5 text-zinc-400" /> Enforcement Policies</h3>
                    <div className="space-y-6">
                        <PolicyToggle title="Force 2FA for Admins" desc="Require second factor for all staff." active />
                        <PolicyToggle title="IP Whitelisting" desc="Restrict Ops access to VPN only." active={false} />
                        <PolicyToggle title="Session Timeout" desc="Auto-logout after 30 mins inactive." active />
                        <PolicyToggle title="Device Fingerprinting" desc="Detect new device logins." active />
                    </div>
                </div>
            </div>

            {/* Detailed Audit Table */}
            <div className="rounded-2xl bg-zinc-900 border border-white/5 overflow-hidden shadow-xl">
                <div className="p-5 border-b border-white/5 bg-zinc-900/50 backdrop-blur flex flex-col md:flex-row gap-4 justify-between items-center">
                    <h3 className="font-bold text-white flex items-center gap-2"><FileText className="w-4 h-4 text-zinc-400" /> Forensic Audit Trail</h3>
                    <div className="relative w-full md:w-72">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Search by IP, User ID, or Event..."
                            className="w-full bg-black/40 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-all"
                        />
                    </div>
                </div>

                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/40 border-b border-white/5">
                        <tr>
                            <th className="px-6 py-4 font-bold">Severity</th>
                            <th className="px-6 py-4 font-bold">Event Action</th>
                            <th className="px-6 py-4 font-bold">Actor</th>
                            <th className="px-6 py-4 font-bold">IP Source</th>
                            <th className="px-6 py-4 font-bold">Timestamp</th>
                            <th className="px-6 py-4 font-bold">Status</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {[
                            { severity: 'info', action: 'User.Login', actor: 'admin@acme.com', ip: '192.168.1.42', time: 'Just now', status: 'Success' },
                            { severity: 'high', action: 'Org.Delete', actor: 'owner@stark.com', ip: '45.22.11.90', time: '2 mins ago', status: 'Blocked' },
                            { severity: 'info', action: 'Billing.Update', actor: 'finance@wayne.com', ip: '10.0.0.51', time: '15 mins ago', status: 'Success' },
                            { severity: 'warn', action: 'Password.Reset', actor: 'user@unknown.net', ip: '172.16.0.1', time: '1 hour ago', status: 'Failed' },
                        ].map((log, i) => (
                            <tr key={i} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <span className={`w-2 h-2 rounded-full inline-block mr-2 ${log.severity === 'high' ? 'bg-red-500 shadow-[0_0_8px_rgba(244,63,94,0.6)]' : log.severity === 'warn' ? 'bg-orange-500' : 'bg-blue-500'}`} />
                                    <span className="text-xs text-zinc-400 capitalize">{log.severity}</span>
                                </td>
                                <td className="px-6 py-4 font-mono text-xs text-zinc-300 group-hover:text-white transition-colors">{log.action}</td>
                                <td className="px-6 py-4 text-white">{log.actor}</td>
                                <td className="px-6 py-4 text-zinc-500 font-mono text-xs">{log.ip}</td>
                                <td className="px-6 py-4 text-zinc-500">{log.time}</td>
                                <td className="px-6 py-4">
                                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${log.status === 'Blocked' ? 'bg-red-500/10 text-red-500 border border-red-500/20' : log.status === 'Failed' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'}`}>
                                        {log.status}
                                    </span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function StatusCard({ title, value, icon: Icon, color, desc }: any) {
    return (
        <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 hover:border-indigo-500/30 transition-all group">
            <div className="flex items-center gap-4 mb-4">
                <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500 group-hover:bg-${color}-500/20 transition-colors`}>
                    <Icon className="w-6 h-6" />
                </div>
                <div>
                    <h3 className="text-sm font-bold text-zinc-400">{title}</h3>
                    <p className="text-xs text-zinc-600">{desc}</p>
                </div>
            </div>
            <div className="text-3xl font-bold text-white tracking-tight">{value}</div>
        </div>
    );
}

function PolicyToggle({ title, desc, active }: any) {
    return (
        <div className="flex items-center justify-between p-4 rounded-xl bg-black/20 border border-white/5">
            <div>
                <h4 className="text-sm font-bold text-white">{title}</h4>
                <p className="text-xs text-zinc-500">{desc}</p>
            </div>
            <div className={`w-11 h-6 rounded-full relative transition-colors cursor-pointer ${active ? 'bg-indigo-600' : 'bg-zinc-700'}`}>
                <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform ${active ? 'left-6' : 'left-1'}`} />
            </div>
        </div>
    );
}
