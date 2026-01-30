import { Shield, Activity, Key, Globe } from "lucide-react";



export default async function Security() {
    const auditLogs = [
        { id: "log_1", action: "Admin Login", user: "John Doe", ip: "192.168.1.1", time: "2 minutes ago" },
        { id: "log_2", action: "Organization Created", user: "Jane Smith", ip: "192.168.1.2", time: "1 hour ago" },
        { id: "log_3", action: "Plan Updated", user: "Mike Johnson", ip: "192.168.1.3", time: "3 hours ago" },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Security & Audit Logs</h1>
                <p className="text-zinc-400">Monitor security events and admin activity.</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Events Today</div>
                            <div className="text-3xl font-bold text-white">127</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Active Sessions</div>
                            <div className="text-3xl font-bold text-white">8</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                            <Key className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">API Keys</div>
                            <div className="text-3xl font-bold text-white">3</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-blue-500/10 text-blue-400">
                            <Globe className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">IP Restrictions</div>
                            <div className="text-3xl font-bold text-white">5</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Audit Logs */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Recent Activity</h3>
                </div>
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                        <tr>
                            <th className="px-6 py-4">Action</th>
                            <th className="px-6 py-4">User</th>
                            <th className="px-6 py-4">IP Address</th>
                            <th className="px-6 py-4">Time</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {auditLogs.map((log) => (
                            <tr key={log.id} className="hover:bg-white/5 transition-colors">
                                <td className="px-6 py-4">
                                    <span className="text-white font-medium">{log.action}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400">{log.user}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 font-mono text-xs">{log.ip}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-500 text-sm">{log.time}</span>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
