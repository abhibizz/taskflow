import { Users, Plus, Shield, Activity, MoreHorizontal } from "lucide-react";



export default async function PartnerAdmins() {
    const admins = [
        { id: "admin_1", name: "John Doe", email: "john@partner.com", role: "Owner", status: "Active", lastActive: "2 hours ago", permissions: "Full Access" },
        { id: "admin_2", name: "Jane Smith", email: "jane@partner.com", role: "Admin", status: "Active", lastActive: "1 day ago", permissions: "Manage Orgs" },
        { id: "admin_3", name: "Mike Johnson", email: "mike@partner.com", role: "Support", status: "Active", lastActive: "5 hours ago", permissions: "View Only" },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Partner Admins</h1>
                    <p className="text-zinc-400">Manage admin users who can access your white label portal.</p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2">
                    <Plus className="w-4 h-4" /> Add Admin
                </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-indigo-500/10 text-indigo-400">
                            <Users className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Total Admins</div>
                            <div className="text-3xl font-bold text-white">{admins.length}</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-emerald-500/10 text-emerald-400">
                            <Activity className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Active Now</div>
                            <div className="text-3xl font-bold text-white">2</div>
                        </div>
                    </div>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5 shadow-lg">
                    <div className="flex items-center gap-4">
                        <div className="p-3 rounded-xl bg-purple-500/10 text-purple-400">
                            <Shield className="w-6 h-6" />
                        </div>
                        <div>
                            <div className="text-sm text-zinc-500 font-medium">Roles</div>
                            <div className="text-3xl font-bold text-white">3</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Admins Table */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Admin Users</h3>
                </div>
                <table className="w-full text-sm text-left">
                    <thead className="text-xs text-zinc-500 uppercase bg-black/20">
                        <tr>
                            <th className="px-6 py-4">Admin</th>
                            <th className="px-6 py-4">Role</th>
                            <th className="px-6 py-4">Permissions</th>
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Last Active</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {admins.map((admin) => (
                            <tr key={admin.id} className="hover:bg-white/5 transition-colors group">
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center text-white font-bold">
                                            {admin.name.split(' ').map(n => n[0]).join('')}
                                        </div>
                                        <div>
                                            <div className="font-bold text-white">{admin.name}</div>
                                            <div className="text-xs text-zinc-500">{admin.email}</div>
                                        </div>
                                    </div>
                                </td>
                                <td className="px-6 py-4">
                                    <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase ${admin.role === 'Owner' ? 'bg-purple-500/10 text-purple-400 border border-purple-500/20' :
                                            admin.role === 'Admin' ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20' :
                                                'bg-zinc-500/10 text-zinc-400 border border-zinc-500/20'
                                        }`}>{admin.role}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 text-sm">{admin.permissions}</span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="bg-emerald-500/10 text-emerald-400 px-2 py-1 rounded text-xs font-bold border border-emerald-500/20">
                                        {admin.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="text-zinc-400 text-sm">{admin.lastActive}</span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="p-2 text-zinc-500 hover:text-white rounded-lg transition-colors hover:bg-white/10">
                                        <MoreHorizontal className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Role Permissions */}
            <div className="bg-zinc-900 border border-white/5 rounded-2xl overflow-hidden shadow-xl">
                <div className="px-6 py-4 border-b border-white/5">
                    <h3 className="text-lg font-semibold text-white">Role Permissions</h3>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { role: "Owner", color: "purple", permissions: ["Full Access", "Manage Admins", "Billing", "Delete Orgs"] },
                            { role: "Admin", color: "indigo", permissions: ["Manage Orgs", "View Analytics", "Support", "Settings"] },
                            { role: "Support", color: "zinc", permissions: ["View Orgs", "Tickets", "Read-only Analytics"] },
                        ].map((role) => (
                            <div key={role.role} className="p-4 rounded-xl bg-zinc-800/50 border border-white/5">
                                <div className={`text-${role.color}-400 font-bold mb-3`}>{role.role}</div>
                                <div className="space-y-2">
                                    {role.permissions.map((perm, i) => (
                                        <div key={i} className="flex items-center gap-2 text-sm text-zinc-400">
                                            <div className={`w-1.5 h-1.5 rounded-full bg-${role.color}-500`} />
                                            {perm}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
