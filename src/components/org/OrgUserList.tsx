"use client";

import { useState } from "react";
import {
    Search,
    Filter,
    MoreHorizontal,
    UserPlus,
    Mail,
    Shield,
    CheckCircle,
    XCircle,
    Trash2
} from "lucide-react";

// Mock Data for Org Users
const MOCK_USERS = [
    { id: 1, name: "Sarah Connor", email: "sarah@skynet.com", role: "Manager", status: "Active", lastActive: "2 mins ago", avatar: "SC" },
    { id: 2, name: "John Wick", email: "john@continental.com", role: "Doer", status: "Active", lastActive: "1 hour ago", avatar: "JW" },
    { id: 3, name: "Tony Stark", email: "tony@stark.com", role: "Admin", status: "Active", lastActive: "Just now", avatar: "TS" },
    { id: 4, name: "Bruce Wayne", email: "bruce@wayne.com", role: "Manager", status: "Inactive", lastActive: "3 days ago", avatar: "BW" },
    { id: 5, name: "Clark Kent", email: "clark@dailyplanet.com", role: "Doer", status: "Active", lastActive: "5 hours ago", avatar: "CK" },
];

export default function OrgUserList() {
    const [users, setUsers] = useState(MOCK_USERS);
    const [search, setSearch] = useState("");
    const [roleFilter, setRoleFilter] = useState("All");
    const [inviteOpen, setInviteOpen] = useState(false);

    // Filtering Logic
    const filteredUsers = users.filter(user => {
        const matchesSearch = user.name.toLowerCase().includes(search.toLowerCase()) || user.email.toLowerCase().includes(search.toLowerCase());
        const matchesRole = roleFilter === "All" || user.role === roleFilter;
        return matchesSearch && matchesRole;
    });

    const handleInvite = (e: any) => {
        e.preventDefault();
        const email = e.target.email.value;
        const role = e.target.role.value;

        // Mock Add
        setUsers([...users, {
            id: Date.now(),
            name: "New Member",
            email,
            role,
            status: "Pending",
            lastActive: "Never",
            avatar: email.substring(0, 2).toUpperCase()
        }]);

        setInviteOpen(false);
    };

    const handleDelete = (id: number) => {
        if (confirm("Remove this user from the organization?")) {
            setUsers(users.filter(u => u.id !== id));
        }
    }

    return (
        <div className="space-y-6">
            {/* Header / Actions */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="relative flex-1 w-full md:max-w-md">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                    <input
                        placeholder="Search members by name or email..."
                        className="w-full pl-10 pr-4 py-2 bg-zinc-900 border border-white/10 rounded-lg text-white focus:outline-none focus:border-indigo-500"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="flex w-full md:w-auto gap-3">
                    <select
                        className="px-3 py-2 bg-zinc-900 border border-white/10 rounded-lg text-zinc-300 focus:outline-none"
                        value={roleFilter}
                        onChange={(e) => setRoleFilter(e.target.value)}
                    >
                        <option value="All">All Roles</option>
                        <option value="Admin">Admin</option>
                        <option value="Manager">Manager</option>
                        <option value="Doer">Doer</option>
                    </select>

                    <button
                        onClick={() => setInviteOpen(true)}
                        className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium rounded-lg transition-colors"
                    >
                        <UserPlus className="w-4 h-4" /> Invite Member
                    </button>
                </div>
            </div>

            {/* Users Table */}
            <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden">
                <table className="w-full text-left">
                    <thead className="bg-white/5 text-zinc-400 text-xs uppercase tracking-wider">
                        <tr>
                            <th className="px-6 py-3 font-medium">User</th>
                            <th className="px-6 py-3 font-medium">Role</th>
                            <th className="px-6 py-3 font-medium">Status</th>
                            <th className="px-6 py-3 font-medium">Last Active</th>
                            <th className="px-6 py-3 font-medium text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {filteredUsers.length > 0 ? (
                            filteredUsers.map((user) => (
                                <tr key={user.id} className="group hover:bg-white/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 font-bold text-sm">
                                                {user.avatar}
                                            </div>
                                            <div>
                                                <div className="font-medium text-white">{user.name}</div>
                                                <div className="text-sm text-zinc-500">{user.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${user.role === 'Admin' ? 'bg-purple-500/10 text-purple-400 border-purple-500/20' :
                                                user.role === 'Manager' ? 'bg-blue-500/10 text-blue-400 border-blue-500/20' :
                                                    'bg-zinc-500/10 text-zinc-400 border-zinc-500/20'
                                            }`}>
                                            {user.role}
                                        </span>
                                    </td>
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-2">
                                            {user.status === 'Active' ? (
                                                <CheckCircle className="w-4 h-4 text-emerald-500" />
                                            ) : (
                                                <Mail className="w-4 h-4 text-amber-500" />
                                            )}
                                            <span className={`text-sm ${user.status === 'Active' ? 'text-zinc-300' : 'text-zinc-500'}`}>
                                                {user.status}
                                            </span>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4 text-sm text-zinc-500">
                                        {user.lastActive}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <button
                                            onClick={() => handleDelete(user.id)}
                                            className="p-2 text-zinc-500 hover:text-red-400 transition-colors rounded-lg hover:bg-white/5"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-zinc-500">
                                    No users found matching your search.
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>

            {/* Invite Modal */}
            {inviteOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl w-full max-w-md p-6 shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h2 className="text-xl font-bold text-white">Invite New Member</h2>
                                <p className="text-sm text-zinc-400 mt-1">Send an invitation to join your organization.</p>
                            </div>
                            <button onClick={() => setInviteOpen(false)} className="text-zinc-500 hover:text-white">
                                <XCircle className="w-6 h-6" />
                            </button>
                        </div>

                        <form onSubmit={handleInvite} className="space-y-4">
                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Email Address</label>
                                <input
                                    name="email"
                                    type="email"
                                    required
                                    placeholder="colleague@company.com"
                                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                                />
                            </div>

                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Role</label>
                                <select
                                    name="role"
                                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500 focus:outline-none"
                                >
                                    <option value="Doer">Doer (Default)</option>
                                    <option value="Manager">Manager</option>
                                    <option value="Admin">Admin</option>
                                </select>
                            </div>

                            <div className="bg-indigo-500/10 border border-indigo-500/20 rounded-lg p-3 flex gap-3 items-start">
                                <Shield className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                                <div className="text-xs text-indigo-300">
                                    Admins have full access. Managers can manage teams. Doers can only view assigned tasks.
                                </div>
                            </div>

                            <div className="pt-4 flex justify-end gap-3">
                                <button
                                    type="button"
                                    onClick={() => setInviteOpen(false)}
                                    className="px-4 py-2 text-zinc-400 hover:text-white text-sm font-medium"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-lg shadow-lg shadow-indigo-500/20"
                                >
                                    Send Invitation
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}
