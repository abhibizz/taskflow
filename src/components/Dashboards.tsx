"use client";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { LayoutDashboard, Users, CheckSquare } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Dashboards() {
    const [activeRole, setActiveRole] = useState<"admin" | "manager" | "doer">("admin");

    return (
        <section id="dashboards" className="py-24 bg-background overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-5xl font-bold tracking-tight mb-6">Built for Every Role</h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto mb-8">
                        Context switching kills productivity. TaskFlow gives each role a dedicated workspace tailored to their needs.
                    </p>

                    <div className="inline-flex p-1 rounded-full bg-secondary border border-border">
                        <button
                            onClick={() => setActiveRole("admin")}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                                activeRole === "admin" ? "bg-background shadow text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Admin Dashboard
                        </button>
                        <button
                            onClick={() => setActiveRole("manager")}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                                activeRole === "manager" ? "bg-background shadow text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Manager View
                        </button>
                        <button
                            onClick={() => setActiveRole("doer")}
                            className={cn(
                                "px-6 py-2 rounded-full text-sm font-medium transition-all",
                                activeRole === "doer" ? "bg-background shadow text-foreground" : "text-muted-foreground hover:text-foreground"
                            )}
                        >
                            Doer Workspace
                        </button>
                    </div>
                </div>

                <div className="relative max-w-5xl mx-auto aspect-video rounded-xl border border-border shadow-2xl bg-card overflow-hidden">
                    {/* Window Controls */}
                    <div className="absolute top-0 w-full h-8 bg-muted/50 border-b border-border flex items-center px-4 gap-2">
                        <div className="w-3 h-3 rounded-full bg-red-500/80" />
                        <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                        <div className="w-3 h-3 rounded-full bg-green-500/80" />
                    </div>

                    {/* Dashboard Content Container */}
                    <div className="pt-8 h-full bg-zinc-950/20">
                        <AnimatePresence mode="wait">
                            {activeRole === "admin" && (
                                <motion.div
                                    key="admin"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="p-8 h-full flex flex-col gap-6"
                                >
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-2xl font-bold flex items-center gap-2"><LayoutDashboard className="text-primary" /> System Overview</h3>
                                        <div className="text-sm text-green-500 font-mono">System Healthy ●</div>
                                    </div>
                                    <div className="grid grid-cols-4 gap-4">
                                        <div className="h-24 rounded-lg bg-card border border-border p-4 shadow-sm flex flex-col justify-between">
                                            <span className="text-muted-foreground text-xs uppercase">Users</span>
                                            <span className="text-2xl font-bold">1,248</span>
                                        </div>
                                        <div className="h-24 rounded-lg bg-card border border-border p-4 shadow-sm flex flex-col justify-between">
                                            <span className="text-muted-foreground text-xs uppercase">Active Projects</span>
                                            <span className="text-2xl font-bold">86</span>
                                        </div>
                                        <div className="h-24 rounded-lg bg-card border border-border p-4 shadow-sm flex flex-col justify-between">
                                            <span className="text-muted-foreground text-xs uppercase">Revenue</span>
                                            <span className="text-2xl font-bold">$42.8k</span>
                                        </div>
                                        <div className="h-24 rounded-lg bg-card border border-border p-4 shadow-sm flex flex-col justify-between">
                                            <span className="text-muted-foreground text-xs uppercase">Uptime</span>
                                            <span className="text-2xl font-bold">99.9%</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 rounded-lg bg-card border border-border p-6 shadow-sm">
                                        <div className="w-full h-4 bg-muted rounded-full overflow-hidden mb-4">
                                            <div className="h-full bg-primary w-3/4" />
                                        </div>
                                        <div className="space-y-2">
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="flex items-center justify-between p-2 hover:bg-muted/50 rounded cursor-pointer">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-8 h-8 rounded-full bg-primary/10" />
                                                        <div className="w-32 h-3 bg-muted rounded" />
                                                    </div>
                                                    <div className="w-16 h-3 bg-green-500/20 rounded" />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeRole === "manager" && (
                                <motion.div
                                    key="manager"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="p-8 h-full flex flex-col gap-6"
                                >
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-2xl font-bold flex items-center gap-2"><Users className="text-blue-500" /> Team Velocity</h3>
                                    </div>
                                    <div className="grid grid-cols-3 gap-6">
                                        <div className="col-span-2 space-y-4">
                                            <div className="h-32 rounded-lg bg-card border border-border p-4 flex items-end gap-2">
                                                {[40, 60, 45, 70, 85, 60, 75].map((h, i) => (
                                                    <div key={i} className="flex-1 bg-blue-500/20 hover:bg-blue-500 rounded-t transition-colors" style={{ height: `${h}%` }} />
                                                ))}
                                            </div>
                                            <div className="h-40 rounded-lg bg-card border border-border p-4 space-y-3">
                                                <div className="text-sm font-bold">Pending Approvals</div>
                                                {[1, 2].map(i => (
                                                    <div key={i} className="flex items-center justify-between p-2 border border-border rounded bg-muted/20">
                                                        <span className="text-sm">Q3 Marketing Budget</span>
                                                        <button className="px-3 py-1 bg-primary text-xs text-white rounded">Approve</button>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="col-span-1 space-y-4">
                                            <div className="rounded-lg bg-card border border-border p-4">
                                                <div className="text-sm font-bold mb-4">Team Load</div>
                                                {[1, 2, 3, 4].map(i => (
                                                    <div key={i} className="mb-3">
                                                        <div className="flex justify-between text-xs mb-1">
                                                            <span>Member {i}</span>
                                                            <span>8{i}%</span>
                                                        </div>
                                                        <div className="w-full h-1.5 bg-muted rounded-full">
                                                            <div className="h-full bg-blue-500 rounded-full" style={{ width: `8${i}%` }} />
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}

                            {activeRole === "doer" && (
                                <motion.div
                                    key="doer"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="p-8 h-full flex flex-col gap-6"
                                >
                                    <div className="flex justify-between items-center">
                                        <h3 className="text-2xl font-bold flex items-center gap-2"><CheckSquare className="text-green-500" /> My Tasks</h3>
                                        <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm">+ New Task</button>
                                    </div>
                                    <div className="flex gap-6 h-full">
                                        <div className="w-1/3 space-y-3">
                                            <div className="font-bold text-sm text-muted-foreground uppercase">To Do (3)</div>
                                            {[1, 2, 3].map(i => (
                                                <div key={i} className="p-3 bg-card border border-border rounded-lg shadow-sm">
                                                    <div className="text-sm font-medium mb-1">Update Documentation</div>
                                                    <div className="text-xs text-muted-foreground">Due Tomorrow</div>
                                                </div>
                                            ))}
                                        </div>
                                        <div className="w-1/3 space-y-3">
                                            <div className="font-bold text-sm text-muted-foreground uppercase">In Progress (1)</div>
                                            <div className="p-3 bg-card border border-primary/50 text-foreground rounded-lg shadow-sm ring-1 ring-primary/20">
                                                <div className="text-sm font-medium mb-1">Fix Navigation Bug</div>
                                                <div className="text-xs text-blue-500">Currently Working</div>
                                            </div>
                                        </div>
                                        <div className="w-1/3 space-y-3">
                                            <div className="font-bold text-sm text-muted-foreground uppercase">Done</div>
                                            <div className="p-3 bg-muted/30 border border-border rounded-lg opacity-50">
                                                <div className="text-sm font-medium mb-1 line-through">Client Meeting</div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                </div>
            </div>
        </section>
    );
}
