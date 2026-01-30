"use client";

import {
    Search,
    Filter,
    Download,
    MoreHorizontal,
    Shield,
    CheckCircle,
    UserX,
    Trash2,
    RefreshCw,
    ExternalLink,
    Lock
} from "lucide-react";
import { useState } from "react";
import { updateUser, resetUserPassword, suspendUser, impersonateOrganization } from "@/actions/superadmin";
import { useRouter } from "next/navigation";

interface UserListInteractiveProps {
    initialUsers: any[];
}

export default function UserListInteractive({ initialUsers }: UserListInteractiveProps) {
    // State
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedUsers, setSelectedUsers] = useState<string[]>([]);
    const [drawerUser, setDrawerUser] = useState<any | null>(null);
    const [filterOpen, setFilterOpen] = useState(false);
    const [addUserOpen, setAddUserOpen] = useState(false);
    const [statusFilter, setStatusFilter] = useState("all");
    const [roleFilter, setRoleFilter] = useState("all");

    // Derived Data
    const filteredUsers = initialUsers.filter(user => {
        const matchesSearch =
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.org.toLowerCase().includes(searchQuery.toLowerCase());

        const matchesStatus = statusFilter === "all" || user.status === statusFilter;
        // Mock role matching (assuming simple string match for now)
        const matchesRole = roleFilter === "all" || user.role.toLowerCase().includes(roleFilter.toLowerCase());

        return matchesSearch && matchesStatus && matchesRole;
    });

    const stats = {
        total: initialUsers.length,
        active: initialUsers.filter(u => u.status === 'Active').length,
        suspended: initialUsers.filter(u => u.status !== 'Active').length,
        admins: initialUsers.filter(u => u.role.toLowerCase().includes('admin')).length
    };

    // Handlers
    const toggleSelectAll = () => {
        if (selectedUsers.length === filteredUsers.length) {
            setSelectedUsers([]);
        } else {
            setSelectedUsers(filteredUsers.map(u => u.id));
        }
    };

    const toggleSelectUser = (id: string) => {
        if (selectedUsers.includes(id)) {
            setSelectedUsers(selectedUsers.filter(uid => uid !== id));
        } else {
            setSelectedUsers([...selectedUsers, id]);
        }
    };

    const handleExport = () => {
        const csv = [
            ["ID", "Name", "Email", "Organization", "Role", "Status", "Last Login"],
            ...filteredUsers.map(u => [
                u.id, u.name, u.email, u.org, u.role, u.status, u.lastLogin
            ])
        ]
            .map(row => row.join(","))
            .join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `users_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
        a.click();
    };

    const handleRoleUpdate = async (userId: string, newRole: string) => {
        // Optimistic update
        await updateUser(userId, { role: newRole });
        alert(`User role updated to ${newRole}`);
    };

    const handleUserSuspend = async (userId: string) => {
        if (!confirm("Are you sure you want to suspend this user?")) return;
        await suspendUser(userId);
        alert("User suspended successfully.");
        setDrawerUser(null);
    };

    const handlePasswordReset = async (userId: string) => {
        const res = await resetUserPassword(userId);
        if (res.success && res.tempPassword) {
            prompt("User password reset. Copy temporary password:", res.tempPassword);
        }
    };

    return (
        <div className="space-y-6 relative">

            {/* KPI Summary Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { label: "Total Users", value: stats.total, color: "text-white" },
                    { label: "Active Users", value: stats.active, color: "text-emerald-400" },
                    { label: "Suspended", value: stats.suspended, color: "text-red-400" },
                    { label: "Admins", value: stats.admins, color: "text-indigo-400" }
                ].map((stat, i) => (
                    <div key={i} className="bg-zinc-900 border border-white/5 rounded-xl p-4 shadow-sm">
                        <p className="text-xs font-medium text-zinc-500 uppercase tracking-wider mb-1">{stat.label}</p>
                        <p className={`text-2xl font-bold ${stat.color}`}>{stat.value.toLocaleString()}</p>
                    </div>
                ))}
            </div>

            {/* Advanced Toolbar */}
            <div className="flex flex-col md:flex-row gap-4 items-center bg-zinc-900 border border-white/5 p-4 rounded-xl">
                <div className="relative flex-1 w-full max-w-lg">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        type="text"
                        placeholder="Search name, email, org..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-black/20 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-zinc-300 focus:outline-none focus:border-indigo-500/50 transition-all"
                    />
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <button
                        onClick={() => setFilterOpen(true)}
                        className={`flex-1 md:flex-none px-3 py-2 border border-white/10 rounded-lg text-sm transition-colors flex items-center justify-center gap-2 ${filterOpen ? 'bg-indigo-600/10 text-indigo-400 border-indigo-500/30' : 'bg-black/20 text-zinc-400 hover:text-white hover:bg-white/5'}`}
                    >
                        <Filter className="w-4 h-4" /> Filters
                    </button>

                    <button
                        onClick={handleExport}
                        className="flex-1 md:flex-none px-3 py-2 bg-black/20 border border-white/10 rounded-lg text-sm text-zinc-400 hover:text-white hover:bg-white/5 flex items-center justify-center gap-2"
                    >
                        <Download className="w-4 h-4" /> Export
                    </button>

                    <button
                        onClick={() => setAddUserOpen(true)}
                        className="flex-1 md:flex-none bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all whitespace-nowrap"
                    >
                        + Add User
                    </button>
                </div>
            </div>

            {/* Filter Modal */}
            {filterOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl p-6 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-200">
                        <h3 className="text-lg font-semibold text-white mb-4">Filter Users</h3>
                        <div className="space-y-4">
                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Status</label>
                                <select
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-2 text-white text-sm"
                                    value={statusFilter}
                                    onChange={(e) => setStatusFilter(e.target.value)}
                                >
                                    <option value="all">All</option>
                                    <option value="Active">Active</option>
                                    <option value="Suspended">Suspended</option>
                                </select>
                            </div>
                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Role</label>
                                <select
                                    className="w-full bg-black/50 border border-white/10 rounded-lg p-2 text-white text-sm"
                                    value={roleFilter}
                                    onChange={(e) => setRoleFilter(e.target.value)}
                                >
                                    <option value="all">All</option>
                                    <option value="admin">Admin</option>
                                    <option value="member">Member</option>
                                </select>
                            </div>
                            <div className="flex justify-end gap-2 mt-6">
                                <button onClick={() => setFilterOpen(false)} className="px-4 py-2 text-sm text-zinc-400 hover:text-white">Cancel</button>
                                <button onClick={() => setFilterOpen(false)} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold">Apply Filters</button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Add User Modal */}
            {addUserOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl w-full max-w-lg p-6 shadow-xl animate-in fade-in zoom-in duration-200">

                        <h2 className="text-xl font-semibold mb-4 text-white">
                            Add New User
                        </h2>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("User created successfully!");
                                setAddUserOpen(false);
                            }}
                            className="space-y-4"
                        >
                            {/* Name */}
                            <div>
                                <label className="text-sm text-white/60">Full Name</label>
                                <input
                                    required
                                    placeholder="John Doe"
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white"
                                />
                            </div>

                            {/* Email */}
                            <div>
                                <label className="text-sm text-white/60">Email</label>
                                <input
                                    type="email"
                                    required
                                    placeholder="john@example.com"
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white"
                                />
                            </div>

                            {/* Organization */}
                            <div>
                                <label className="text-sm text-white/60">Organization</label>
                                <input
                                    placeholder="Acme Corp"
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white"
                                />
                            </div>

                            {/* Role */}
                            <div>
                                <label className="text-sm text-white/60">Role</label>
                                <select className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white">
                                    <option>Member</option>
                                    <option>Org Admin</option>
                                    <option>Viewer</option>
                                </select>
                            </div>

                            {/* Status */}
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <span className="text-sm text-white/60">Active Status</span>
                                <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setAddUserOpen(false)}
                                    className="px-4 py-2 border border-white/10 rounded-lg text-zinc-400 hover:text-white hover:bg-white/5 transition-colors text-sm"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg text-white font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
                                >
                                    Create User
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Users Table */}
            <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden shadow-xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left">
                        <thead className="text-xs text-zinc-500 uppercase bg-white/5">
                            <tr>
                                <th className="p-4 w-4">
                                    <input
                                        type="checkbox"
                                        className="rounded border-white/10 bg-black/50 checked:bg-indigo-500"
                                        checked={selectedUsers.length === filteredUsers.length && filteredUsers.length > 0}
                                        onChange={toggleSelectAll}
                                    />
                                </th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Organization</th>
                                <th className="px-6 py-4">Role</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Last Login</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {filteredUsers.map((user) => (
                                <tr key={user.id} className="hover:bg-white/5 transition-colors group">
                                    <td className="p-4">
                                        <input
                                            type="checkbox"
                                            className="rounded border-white/10 bg-black/50 checked:bg-indigo-500"
                                            checked={selectedUsers.includes(user.id)}
                                            onChange={() => toggleSelectUser(user.id)}
                                        />
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-9 h-9 rounded-full bg-indigo-600 flex items-center justify-center text-sm font-bold text-white shadow-lg shadow-indigo-500/20">
                                                {user.name[0]}
                                            </div>
                                            <div>
                                                <div className="font-medium text-white">{user.name}</div>
                                                <div className="text-xs text-zinc-500">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-400">{user.org}</td>
                                    <td className="px-6 py-4">
                                        <select
                                            onChange={(e) => handleRoleUpdate(user.id, e.target.value)}
                                            defaultValue={user.role}
                                            className="bg-black/20 border border-white/10 rounded px-2 py-1 text-xs text-zinc-300 focus:border-indigo-500 focus:outline-none cursor-pointer hover:bg-white/5 transition-colors"
                                        >
                                            <option value="Org Admin">Org Admin</option>
                                            <option value="Member">Member</option>
                                            <option value="Viewer">Viewer</option>
                                        </select>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${user.status === 'Active' ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'
                                            }`}>
                                            {user.status}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4 text-zinc-500">{user.lastLogin}</td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => setDrawerUser(user)}
                                            className="p-2 text-zinc-500 hover:text-white rounded-lg transition-colors hover:bg-white/10"
                                        >
                                            <MoreHorizontal className="w-5 h-5" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {filteredUsers.length === 0 && <div className="p-12 text-center text-zinc-500">No users found.</div>}
            </div>

            {/* Bulk Action Bar */}
            {selectedUsers.length > 0 && (
                <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-zinc-900 border border-white/10 p-2 pr-4 rounded-xl shadow-2xl flex items-center gap-4 animate-in slide-in-from-bottom-5 fade-in duration-300 z-40">
                    <div className="bg-white/10 px-3 py-1.5 rounded-lg text-sm text-white font-medium">
                        {selectedUsers.length} Selected
                    </div>
                    <div className="h-6 w-px bg-white/10"></div>
                    <button className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors">
                        <Shield className="w-4 h-4" /> Suspend
                    </button>
                    <button className="flex items-center gap-2 text-sm text-zinc-300 hover:text-white transition-colors">
                        <CheckCircle className="w-4 h-4" /> Activate
                    </button>
                    <button className="flex items-center gap-2 text-sm text-red-400 hover:text-red-300 transition-colors">
                        <Trash2 className="w-4 h-4" /> Delete
                    </button>
                </div>
            )}

            {/* User Detail Drawer */}
            {drawerUser && (
                <>
                    <div
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 transition-opacity"
                        onClick={() => setDrawerUser(null)}
                    />
                    <div className="fixed right-0 top-0 h-full w-96 bg-zinc-950 border-l border-white/10 p-6 z-50 shadow-2xl transform transition-transform animate-in slide-in-from-right duration-300 flex flex-col">
                        <div className="flex justify-between items-start mb-8">
                            <h3 className="text-xl font-bold text-white">User Details</h3>
                            <button onClick={() => setDrawerUser(null)} className="text-zinc-500 hover:text-white">✕</button>
                        </div>

                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-16 h-16 rounded-full bg-indigo-600 flex items-center justify-center text-2xl font-bold text-white shadow-lg shadow-indigo-500/20">
                                {drawerUser.name[0]}
                            </div>
                            <div>
                                <h4 className="text-lg font-semibold text-white">{drawerUser.name}</h4>
                                <p className="text-zinc-400 text-sm">{drawerUser.email}</p>
                            </div>
                        </div>

                        <div className="space-y-6 flex-1 overflow-y-auto">
                            <div className="space-y-1">
                                <label className="text-xs uppercase text-zinc-500 font-semibold tracking-wider">Organization</label>
                                <div className="text-zinc-300">{drawerUser.org}</div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs uppercase text-zinc-500 font-semibold tracking-wider">Role</label>
                                <div className="text-zinc-300">{drawerUser.role}</div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs uppercase text-zinc-500 font-semibold tracking-wider">Status</label>
                                <div className="flex items-center gap-2">
                                    <span className={`w-2 h-2 rounded-full ${drawerUser.status === 'Active' ? 'bg-emerald-500' : 'bg-red-500'}`}></span>
                                    <span className="text-zinc-300">{drawerUser.status}</span>
                                </div>
                            </div>
                            <div className="space-y-1">
                                <label className="text-xs uppercase text-zinc-500 font-semibold tracking-wider">Last Login</label>
                                <div className="text-zinc-300">{drawerUser.lastLogin}</div>
                            </div>

                            <div className="pt-6 border-t border-white/10">
                                <h5 className="text-sm font-semibold text-white mb-4">Security & Actions</h5>
                                <div className="space-y-3">
                                    <button className="w-full flex items-center justify-center gap-2 border border-white/10 hover:bg-white/5 text-zinc-300 p-2.5 rounded-lg transition-colors text-sm font-medium">
                                        <ExternalLink className="w-4 h-4" /> Impersonate User
                                    </button>
                                    <button
                                        onClick={() => handlePasswordReset(drawerUser.id)}
                                        className="w-full flex items-center justify-center gap-2 border border-white/10 hover:bg-white/5 text-zinc-300 p-2.5 rounded-lg transition-colors text-sm font-medium"
                                    >
                                        <Lock className="w-4 h-4" /> Reset Password
                                    </button>
                                    <button
                                        onClick={() => handleUserSuspend(drawerUser.id)}
                                        className="w-full flex items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 p-2.5 rounded-lg transition-colors text-sm font-medium"
                                    >
                                        <UserX className="w-4 h-4" /> Suspend Account
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
