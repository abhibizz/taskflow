"use client";

import {
    CreditCard,
    Check,
    Plus,
    Edit2,
    DollarSign,
    Zap,
    Download,
    Trash2,
    X
} from "lucide-react";
import { useState, useEffect } from "react";

// Updated Data Model
const INITIAL_PLANS = [
    {
        id: 1,
        name: 'Starter',
        monthlyPrice: 0,
        yearlyPrice: 0,
        interval: 'month',
        features: ['Up to 5 users', 'Basic Analytics', 'Community Support'],
        activeOrgs: 450,
        active: true,
        description: 'Perfect for small teams and startups.'
    },
    {
        id: 2,
        name: 'Pro',
        monthlyPrice: 29,
        yearlyPrice: 290,
        interval: 'month',
        features: ['Unlimited users', 'Advanced Workflows', 'Priority Support', 'SSO'],
        activeOrgs: 680,
        active: true,
        description: 'Best for growing businesses with advanced needs.'
    },
    {
        id: 3,
        name: 'Enterprise',
        monthlyPrice: 99,
        yearlyPrice: 990,
        interval: 'month',
        features: ['Unlimited everything', 'Dedicated Success Manager', 'SLA', 'Custom Integrations'],
        activeOrgs: 118,
        active: true,
        description: 'For large organizations requiring maximum control.'
    }
];

export default function BillingInteractive() {
    // State
    const [plans, setPlans] = useState(INITIAL_PLANS);
    const [createOpen, setCreateOpen] = useState(false);

    // Edit Modal State
    const [editPlan, setEditPlan] = useState<any | null>(null);
    const [editName, setEditName] = useState("");
    const [editMonthlyPrice, setEditMonthlyPrice] = useState(0);
    const [editYearlyPrice, setEditYearlyPrice] = useState(0);
    const [editDescription, setEditDescription] = useState("");
    const [editFeatures, setEditFeatures] = useState<string[]>([]);

    // Create Modal State
    const [createFeatures, setCreateFeatures] = useState<string[]>([]);

    // Sync Edit State when opening modal
    useEffect(() => {
        if (editPlan) {
            setEditName(editPlan.name);
            setEditMonthlyPrice(editPlan.monthlyPrice);
            setEditYearlyPrice(editPlan.yearlyPrice);
            setEditDescription(editPlan.description);
            setEditFeatures([...planFeatures(editPlan)]);
        }
    }, [editPlan]);

    // Helper to get features safely
    const planFeatures = (p: any) => p.features || [];

    // Feature Handlers (Edit)
    const updateEditFeature = (index: number, value: string) => {
        const updated = [...editFeatures];
        updated[index] = value;
        setEditFeatures(updated);
    };

    const addEditFeature = () => {
        setEditFeatures([...editFeatures, ""]);
    };

    const removeEditFeature = (index: number) => {
        setEditFeatures(editFeatures.filter((_, i) => i !== index));
    };

    // Feature Handlers (Create)
    const addCreateFeature = (val: string) => {
        if (!val) return;
        setCreateFeatures([...createFeatures, val]);
    };

    const removeCreateFeature = (index: number) => {
        setCreateFeatures(createFeatures.filter((_, i) => i !== index));
    };


    // Action Handlers
    const handleExport = () => {
        const csv = [
            ["Plan", "Monthly Price", "Yearly Price", "Status", "Active Orgs", "Description"],
            ...plans.map(p => [
                p.name,
                p.monthlyPrice,
                p.yearlyPrice,
                p.active ? "Active" : "Inactive",
                p.activeOrgs,
                // @ts-ignore
                `"${(p.description || '').replace(/"/g, '""')}"`
            ])
        ].map(row => row.join(",")).join("\n");

        const blob = new Blob([csv], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `plans_export_${new Date().toISOString().split('T')[0]}.csv`;
        a.click();
    };

    const togglePlanStatus = (id: number) => {
        setPlans(prev => prev.map(p =>
            p.id === id ? { ...p, active: !p.active } : p
        ));
    };

    const deletePlan = (id: number) => {
        if (confirm("Are you sure you want to delete this plan?")) {
            setPlans(prev => prev.filter(p => p.id !== id));
            setEditPlan(null);
        }
    };

    const saveEditPlan = () => {
        setPlans(prev => prev.map(p =>
            p.id === editPlan.id ? {
                ...p,
                name: editName,
                monthlyPrice: Number(editMonthlyPrice),
                yearlyPrice: Number(editYearlyPrice),
                description: editDescription,
                features: editFeatures
            } : p
        ));
        setEditPlan(null);
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Billing & Plans</h1>
                    <p className="text-zinc-400">Manage SaaS pricing tiers, coupons, and payment gateways.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <button
                        onClick={handleExport}
                        className="flex-1 md:flex-none px-4 py-2 bg-zinc-900 border border-white/10 hover:bg-white/5 text-zinc-300 rounded-lg text-sm font-bold transition-all flex items-center justify-center gap-2"
                    >
                        <Download className="w-4 h-4" /> Export
                    </button>
                    <button
                        onClick={() => {
                            setCreateFeatures([]);
                            setCreateOpen(true);
                        }}
                        className="flex-1 md:flex-none px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center justify-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> Create Plan
                    </button>
                </div>
            </div>

            {/* Revenue Overview - Static but pretty */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-indigo-900/50 to-zinc-900 border border-indigo-500/20 relative overflow-hidden">
                    <div className="relative z-10">
                        <p className="text-indigo-300 font-medium mb-1">Total MRR</p>
                        <h2 className="text-3xl font-bold text-white">$124,500</h2>
                        <p className="text-sm text-indigo-200/60 mt-2">+12.5% from last month</p>
                    </div>
                    <DollarSign className="absolute -right-4 -bottom-4 w-32 h-32 text-indigo-500/10" />
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
                    <p className="text-zinc-400 font-medium mb-1">Avg. Revenue Per User (ARPU)</p>
                    <h2 className="text-3xl font-bold text-white">$42.00</h2>
                </div>
                <div className="p-6 rounded-2xl bg-zinc-900 border border-white/5">
                    <p className="text-zinc-400 font-medium mb-1">Churn Rate</p>
                    <h2 className="text-3xl font-bold text-white">2.4%</h2>
                    <p className="text-sm text-emerald-400 mt-2">-0.5% improvement</p>
                </div>
            </div>

            <h2 className="text-xl font-bold mt-8">Active Plans</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {plans.map((plan: any) => (
                    <div key={plan.id} className={`group relative p-6 rounded-2xl border transition-all hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col ${plan.active ? 'bg-zinc-900 border-white/5 hover:border-indigo-500/50' : 'bg-black/40 border-white/5 opacity-75'}`}>

                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-lg font-bold text-white">{plan.name}</h3>
                                <p className="text-white/60 text-sm mt-1 min-h-[40px]">
                                    {plan.description}
                                </p>
                            </div>
                            <button
                                onClick={() => togglePlanStatus(plan.id)}
                                className={`p-2 rounded-lg transition-colors ${plan.active ? "bg-emerald-500/10 text-emerald-500 hover:bg-emerald-500/20" : "bg-red-500/10 text-red-500 hover:bg-red-500/20"
                                    }`}
                                title={plan.active ? "Deactivate Plan" : "Activate Plan"}
                            >
                                <Zap className={`w-5 h-5 ${plan.active ? "fill-current" : ""}`} />
                            </button>
                        </div>

                        {/* Price Display */}
                        <div className="mb-6 pb-6 border-b border-white/5">
                            <div className="flex items-baseline gap-1">
                                <span className="text-3xl font-bold text-white">${plan.monthlyPrice}</span>
                                <span className="text-zinc-500">/mo</span>
                            </div>
                            <div className="text-sm text-zinc-500 mt-1">
                                ${plan.yearlyPrice} billed yearly
                            </div>
                        </div>

                        <div className="space-y-3 mb-8 flex-1">
                            {plan.features?.map((feature: string, i: number) => (
                                <div key={i} className="flex items-start gap-3 text-sm text-zinc-400">
                                    <Check className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
                                    <span>{feature}</span>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between">
                            <div className="text-sm">
                                <span className="block text-white font-bold">{plan.activeOrgs}</span>
                                <span className="text-zinc-500">active orgs</span>
                            </div>
                            <button
                                onClick={() => setEditPlan(plan)}
                                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-sm font-medium transition-colors"
                            >
                                <Edit2 className="w-3 h-3" /> Edit
                            </button>
                        </div>
                    </div>
                ))}
            </div>

            {/* Create Plan Modal */}
            {createOpen && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl w-full max-w-lg p-6 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-y-auto max-h-[90vh]">
                        <h2 className="text-xl font-bold mb-4 text-white">Create Pricing Plan</h2>
                        <form
                            onSubmit={(e: any) => {
                                e.preventDefault();
                                const name = e.target.name.value;
                                const monthlyPrice = e.target.monthlyPrice.value;
                                const yearlyPrice = e.target.yearlyPrice.value;
                                const description = e.target.description.value;

                                setPlans([...plans, {
                                    id: Date.now(),
                                    name,
                                    monthlyPrice: Number(monthlyPrice),
                                    yearlyPrice: Number(yearlyPrice),
                                    interval: 'month',
                                    features: createFeatures,
                                    activeOrgs: 0,
                                    active: true,
                                    // @ts-ignore
                                    description
                                }]);
                                setCreateOpen(false);
                            }}
                            className="space-y-4"
                        >
                            {/* Plan Name */}
                            <div>
                                <label className="text-sm text-zinc-400 flex items-center gap-2 mb-1">
                                    Plan Name <span title="Public name" className="cursor-help text-zinc-600">ⓘ</span>
                                </label>
                                <input name="name" placeholder="e.g. Enterprise Plus" required className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500" />
                            </div>

                            {/* Prices */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-zinc-400 mb-1 block">Monthly Price ($)</label>
                                    <input name="monthlyPrice" type="number" placeholder="49" required className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500" />
                                </div>
                                <div>
                                    <label className="text-sm text-zinc-400 mb-1 block">Yearly Price ($)</label>
                                    <input name="yearlyPrice" type="number" placeholder="490" required className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500" />
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Description</label>
                                <textarea name="description" placeholder="Plan summary..." className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500 min-h-[80px]" />
                            </div>

                            {/* Features Builder */}
                            <div>
                                <label className="text-sm text-zinc-400 mb-2 block">Features</label>
                                <div className="flex gap-2 mb-3">
                                    <input
                                        id="createFeatureInput"
                                        placeholder="Add feature..."
                                        className="flex-1 px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500"
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter') {
                                                e.preventDefault();
                                                const input = e.currentTarget;
                                                addCreateFeature(input.value);
                                                input.value = "";
                                            }
                                        }}
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const input = document.getElementById("createFeatureInput") as HTMLInputElement;
                                            addCreateFeature(input.value);
                                            input.value = "";
                                        }}
                                        className="px-4 py-2 bg-indigo-600 rounded-lg text-white"
                                    >
                                        Add
                                    </button>
                                </div>
                                <ul className="space-y-2">
                                    {createFeatures.map((f, i) => (
                                        <li key={i} className="flex justify-between items-center bg-white/5 px-3 py-2 rounded-lg text-sm group">
                                            <span className="text-zinc-300 flex items-center gap-2"><Check className="w-3 h-3 text-emerald-500" /> {f}</span>
                                            <button type="button" onClick={() => removeCreateFeature(i)} className="text-zinc-500 hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div className="flex justify-end gap-3 pt-4 border-t border-white/10 mt-6">
                                <button type="button" onClick={() => setCreateOpen(false)} className="px-4 py-2 text-sm text-zinc-400 hover:text-white">Cancel</button>
                                <button className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-white text-sm font-bold shadow-lg shadow-indigo-500/20">Create Plan</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Edit Plan Modal - Fully Dynamic */}
            {editPlan && (
                <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                    <div className="bg-zinc-900 border border-white/10 rounded-xl w-full max-w-lg p-6 shadow-2xl animate-in fade-in zoom-in duration-200 overflow-y-auto max-h-[90vh]">
                        <h2 className="text-xl font-bold mb-4 text-white">Edit Plan</h2>

                        <div className="space-y-4">
                            {/* Name */}
                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Plan Name</label>
                                <input
                                    value={editName}
                                    onChange={(e) => setEditName(e.target.value)}
                                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500"
                                />
                            </div>

                            {/* Prices */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="text-sm text-zinc-400 mb-1 block">Monthly Price ($)</label>
                                    <input
                                        type="number"
                                        value={editMonthlyPrice}
                                        onChange={(e) => setEditMonthlyPrice(Number(e.target.value))}
                                        className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500"
                                    />
                                </div>
                                <div>
                                    <label className="text-sm text-zinc-400 mb-1 block">Yearly Price ($)</label>
                                    <input
                                        type="number"
                                        value={editYearlyPrice}
                                        onChange={(e) => setEditYearlyPrice(Number(e.target.value))}
                                        className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500"
                                    />
                                </div>
                            </div>

                            {/* Description */}
                            <div>
                                <label className="text-sm text-zinc-400 mb-1 block">Description</label>
                                <textarea
                                    value={editDescription}
                                    onChange={(e) => setEditDescription(e.target.value)}
                                    className="w-full px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white focus:border-indigo-500 min-h-[80px]"
                                />
                            </div>

                            {/* Dynamic Features Editor */}
                            <div>
                                <label className="text-sm text-zinc-400 mb-2 block">Features</label>
                                <div className="space-y-2 mb-3">
                                    {editFeatures.map((feature, i) => (
                                        <div key={i} className="flex gap-2">
                                            <input
                                                value={feature}
                                                onChange={(e) => updateEditFeature(i, e.target.value)}
                                                className="flex-1 px-3 py-2 bg-black/50 border border-white/10 rounded-lg text-white text-sm focus:border-indigo-500"
                                            />
                                            <button
                                                onClick={() => removeEditFeature(i)}
                                                className="text-zinc-500 hover:text-red-400 px-2"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={addEditFeature}
                                    className="text-indigo-400 hover:text-indigo-300 text-sm font-medium flex items-center gap-1"
                                >
                                    <Plus className="w-3 h-3" /> Add Feature
                                </button>
                            </div>

                            {/* Actions */}
                            <div className="flex justify-between items-center pt-6 border-t border-white/10 mt-6">
                                <button
                                    onClick={() => deletePlan(editPlan.id)}
                                    className="text-red-400 hover:text-red-300 text-sm font-medium flex items-center gap-2"
                                >
                                    <Trash2 className="w-4 h-4" /> Delete
                                </button>
                                <div className="flex gap-3">
                                    <button
                                        onClick={() => setEditPlan(null)}
                                        className="px-4 py-2 text-sm text-zinc-400 hover:text-white"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        onClick={saveEditPlan}
                                        className="bg-indigo-600 hover:bg-indigo-500 px-4 py-2 rounded-lg text-white text-sm font-bold shadow-lg shadow-indigo-500/20"
                                    >
                                        Save Changes
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
