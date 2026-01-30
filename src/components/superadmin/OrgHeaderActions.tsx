"use client";

import { Plus } from "lucide-react";
import { useState } from "react";

export default function OrgHeaderActions() {
    const [openOrgModal, setOpenOrgModal] = useState(false);

    return (
        <>
            <div className="flex gap-3">
                <button
                    onClick={() => setOpenOrgModal(true)}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95 flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    New Organization
                </button>
            </div>

            {openOrgModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl w-full max-w-xl p-6 shadow-2xl animate-in fade-in zoom-in duration-200">

                        <h2 className="text-xl font-semibold mb-4 text-white">
                            Create New Organization
                        </h2>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Organization Created! (Mock)");
                                setOpenOrgModal(false);
                            }}
                            className="space-y-4"
                        >

                            {/* Organization Name */}
                            <div>
                                <label className="text-sm text-zinc-400">Organization Name</label>
                                <input
                                    type="text"
                                    required
                                    placeholder="Acme Corp"
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white transition-colors"
                                />
                            </div>

                            {/* Slug */}
                            <div>
                                <label className="text-sm text-zinc-400">Slug</label>
                                <input
                                    type="text"
                                    placeholder="acme-corp"
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white transition-colors"
                                />
                            </div>

                            {/* Owner Email */}
                            <div>
                                <label className="text-sm text-zinc-400">Owner Email</label>
                                <input
                                    type="email"
                                    placeholder="admin@acme.com"
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white transition-colors"
                                />
                            </div>

                            {/* Plan */}
                            <div>
                                <label className="text-sm text-zinc-400">Plan</label>
                                <select className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-zinc-300 transition-colors appearance-none">
                                    <option>Starter</option>
                                    <option>Pro</option>
                                    <option>Enterprise</option>
                                </select>
                            </div>

                            {/* Status */}
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <span className="text-sm text-zinc-300">Active Status</span>
                                <input type="checkbox" defaultChecked className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                            </div>

                            {/* Actions */}
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setOpenOrgModal(false)}
                                    className="px-4 py-2 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg text-white text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
                                >
                                    Create Organization
                                </button>
                            </div>

                        </form>

                    </div>
                </div>
            )}
        </>
    );
}
