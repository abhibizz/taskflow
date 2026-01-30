"use client";

import { Download, Plus } from "lucide-react";
import { useState } from "react";

export default function HeaderActions() {
    const [isDownloading, setIsDownloading] = useState(false);
    const [openFeatureFlagModal, setOpenFeatureFlagModal] = useState(false);

    const handleDownload = () => {
        setIsDownloading(true);
        // Simulate download delay
        setTimeout(() => {
            setIsDownloading(false);
            alert("Report successfully downloaded! (Mock)");
        }, 1500);
    };

    return (
        <>
            <div className="flex gap-3">
                <button
                    onClick={handleDownload}
                    disabled={isDownloading}
                    className="flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-sm font-medium hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    <Download className={`w-4 h-4 ${isDownloading ? 'animate-bounce' : ''}`} />
                    {isDownloading ? "Generating..." : "Download Report"}
                </button>
                <button
                    onClick={() => setOpenFeatureFlagModal(true)}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all active:scale-95"
                >
                    <Plus className="w-4 h-4" />
                    New Feature Flag
                </button>
            </div>

            {/* Feature Flag Modal */}
            {openFeatureFlagModal && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl w-full max-w-lg p-6 shadow-2xl animate-in fade-in zoom-in duration-200">

                        <h2 className="text-xl font-semibold mb-4 text-white">
                            Create New Feature Flag
                        </h2>

                        <form
                            onSubmit={(e) => {
                                e.preventDefault();
                                alert("Feature Flag Created!");
                                setOpenFeatureFlagModal(false);
                            }}
                            className="space-y-4"
                        >
                            {/* Feature Name */}
                            <div>
                                <label className="text-sm text-zinc-400">Feature Name</label>
                                <input
                                    type="text"
                                    placeholder="ex: enable_ai_tasks"
                                    required
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white transition-colors"
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="text-sm text-zinc-400">Description</label>
                                <textarea
                                    placeholder="Describe this feature flag..."
                                    className="w-full mt-1 px-3 py-2 rounded-lg bg-black/50 border border-white/10 focus:outline-none focus:border-indigo-500 text-white transition-colors min-h-[80px]"
                                />
                            </div>

                            {/* Toggle */}
                            <div className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                                <span className="text-sm text-zinc-300">Enable Feature Immediately</span>
                                <input type="checkbox" className="w-5 h-5 accent-indigo-600 rounded cursor-pointer" />
                            </div>

                            {/* Buttons */}
                            <div className="flex justify-end gap-3 pt-4">
                                <button
                                    type="button"
                                    onClick={() => setOpenFeatureFlagModal(false)}
                                    className="px-4 py-2 rounded-lg border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 transition-colors text-sm font-medium"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2 rounded-lg text-white text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all hover:scale-105"
                                >
                                    Save Feature Flag
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </>
    );
}
