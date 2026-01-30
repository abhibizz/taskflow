"use client";

import { useState } from "react";
import { CreditCard, Edit2, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { overrideSubscriptionStatus } from "@/actions/superadmin";

export default function SubscriptionManager({ orgId, currentStatus }: { orgId: string, currentStatus: string }) {
    const [isOpen, setIsOpen] = useState(false);
    const [status, setStatus] = useState(currentStatus);
    const [isLoading, setIsLoading] = useState(false);

    const handleOverride = async (newStatus: string) => {
        if (!confirm(`Are you sure you want to force status to ${newStatus}?`)) return;
        setIsLoading(true);
        await overrideSubscriptionStatus(orgId, newStatus);
        setStatus(newStatus);
        setIsOpen(false);
        setIsLoading(false);
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="w-full mt-6 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-sm font-medium transition-colors flex items-center justify-center gap-2"
            >
                <Edit2 className="w-3 h-3" /> Manage Subscription
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl p-6 w-full max-w-sm shadow-2xl animate-in fade-in zoom-in duration-200">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-bold text-white flex items-center gap-2">
                                <CreditCard className="w-5 h-5" /> Override Status
                            </h3>
                            <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white"><XCircle className="w-5 h-5" /></button>
                        </div>

                        <p className="text-sm text-zinc-400 mb-6">
                            Manually override the subscription status for this organization. This will bypass strip synchronization.
                        </p>

                        <div className="space-y-3">
                            <button
                                onClick={() => handleOverride('Active')}
                                disabled={isLoading}
                                className="w-full flex items-center justify-between p-3 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/20 transition-colors"
                            >
                                <span className="flex items-center gap-2"><CheckCircle className="w-4 h-4" /> Active</span>
                                {status === 'Active' && <span className="text-xs bg-emerald-500 text-black px-2 py-0.5 rounded-full font-bold">CURRENT</span>}
                            </button>

                            <button
                                onClick={() => handleOverride('Past Due')}
                                disabled={isLoading}
                                className="w-full flex items-center justify-between p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 text-orange-400 hover:bg-orange-500/20 transition-colors"
                            >
                                <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Past Due</span>
                                {status === 'Past Due' && <span className="text-xs bg-orange-500 text-black px-2 py-0.5 rounded-full font-bold">CURRENT</span>}
                            </button>

                            <button
                                onClick={() => handleOverride('Canceled')}
                                disabled={isLoading}
                                className="w-full flex items-center justify-between p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-colors"
                            >
                                <span className="flex items-center gap-2"><XCircle className="w-4 h-4" /> Canceled</span>
                                {status === 'Canceled' && <span className="text-xs bg-red-500 text-black px-2 py-0.5 rounded-full font-bold">CURRENT</span>}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
