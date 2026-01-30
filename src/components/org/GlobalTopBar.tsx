"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    Search,
    Bell,
    Plus,
    ChevronDown,
    Menu,
    X,
    LayoutDashboard,
    FolderOpen,
    CheckSquare,
    Users,
    BarChart3,
    CreditCard,
    Settings,
    MessageSquare,
    Clock,
    FileText
} from "lucide-react";

export default function GlobalTopBar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    // Mock Toast Notification
    const showToast = (action: string) => {
        // In a real app, use a toast library like Sonner or React Hot Toast
        const toast = document.createElement("div");
        toast.className = "fixed bottom-5 right-5 bg-zinc-900 border border-white/10 text-white px-4 py-3 rounded-lg shadow-2xl flex items-center gap-2 animate-in slide-in-from-bottom-5 z-50";
        toast.innerHTML = `<span class="text-emerald-400">✓</span> ${action} Successful`;
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 3000);
    };

    // Replicating Menu Logic for Mobile (Ideally should be shared config)
    const menus = {
        owner: [
            { name: "Home", href: "/org/dashboard/owner", icon: LayoutDashboard },
            { name: "Projects", href: "/org/dashboard/owner/projects", icon: FolderOpen },
            { name: "Task Board", href: "/org/dashboard/owner/tasks", icon: CheckSquare },
            { name: "Team", href: "/org/dashboard/owner/users", icon: Users },
            { name: "Reports", href: "/org/dashboard/owner/reports", icon: BarChart3 },
            { name: "Billing", href: "/org/dashboard/owner/billing", icon: CreditCard },
            { name: "Settings", href: "/org/dashboard/owner/settings", icon: Settings },
        ],
        admin: [
            { name: "Operations", href: "/org/dashboard/admin", icon: LayoutDashboard },
            { name: "Approvals", href: "/org/dashboard/admin/approvals", icon: CheckSquare },
            { name: "Schedule", href: "/org/dashboard/admin/schedule", icon: Clock },
            { name: "Chat", href: "/org/dashboard/admin/messages", icon: MessageSquare },
        ],
        doer: [
            { name: "My Workspace", href: "/org/dashboard/doer", icon: LayoutDashboard },
            { name: "My Tasks", href: "/org/dashboard/doer/tasks", icon: CheckSquare },
        ]
    };

    // Determine role (simplified for mock)
    const isOwner = pathname.includes("/owner");
    const isAdmin = pathname.includes("/admin");
    const role = isOwner ? "owner" : isAdmin ? "admin" : "doer";
    // @ts-ignore
    const currentMenu = menus[role] || menus.doer;


    return (
        <header className="h-16 border-b border-white/5 bg-zinc-900/50 backdrop-blur-xl flex items-center justify-between px-4 md:px-6 sticky top-0 z-40">
            {/* Left: Search & Mobile Toggle */}
            <div className="flex items-center gap-4 flex-1">
                {/* Mobile Hamburger */}
                <button
                    onClick={toggleMenu}
                    className="lg:hidden p-2 text-zinc-400 hover:text-white rounded-lg hover:bg-white/5"
                >
                    <Menu className="w-6 h-6" />
                </button>

                <div className="relative w-full max-w-xs md:max-w-md group hidden md:block">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 group-focus-within:text-indigo-400 transition-colors" />
                    <input
                        type="text"
                        placeholder="Search tasks, projects, or people..."
                        className="w-full bg-black/20 border border-white/5 rounded-lg pl-10 pr-12 py-2 text-sm text-white placeholder:text-zinc-600 focus:outline-none focus:border-indigo-500/50 focus:bg-black/40 transition-all"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                        <span className="bg-white/10 text-zinc-500 text-[10px] px-1.5 py-0.5 rounded border border-white/5">⌘</span>
                        <span className="bg-white/10 text-zinc-500 text-[10px] px-1.5 py-0.5 rounded border border-white/5">K</span>
                    </div>
                </div>
            </div>

            {/* Right: Actions */}
            <div className="flex items-center gap-2 md:gap-4">
                <button
                    onClick={() => showToast("Create Task")}
                    className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-3 py-2 md:px-4 rounded-lg text-sm font-medium transition-all shadow-[0_0_20px_-5px_rgba(79,70,229,0.3)] hover:shadow-[0_0_25px_-5px_rgba(79,70,229,0.5)]"
                >
                    <Plus className="w-4 h-4" />
                    <span className="hidden md:inline">Create Task</span>
                </button>

                <div className="h-6 w-px bg-white/10 mx-2 hidden md:block"></div>

                <button
                    onClick={() => showToast("Check Notifications")}
                    className="relative p-2 text-zinc-400 hover:text-white transition-colors rounded-lg hover:bg-white/5"
                >
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-zinc-900"></span>
                </button>

                <button className="flex items-center gap-2 pl-2 pr-1 py-1 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald-500 to-teal-500 flex items-center justify-center text-xs font-bold text-white">
                        OP
                    </div>
                    <div className="text-left hidden md:block">
                        <div className="text-xs font-medium text-white">Oliver P.</div>
                        <div className="text-[10px] text-zinc-500">Org Owner</div>
                    </div>
                    <ChevronDown className="w-4 h-4 text-zinc-500 hidden md:block" />
                </button>
            </div>

            {/* Mobile Sidebar Overlay */}
            {isMobileMenuOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-black/80 backdrop-blur-sm animate-in fade-in"
                        onClick={toggleMenu}
                    ></div>

                    {/* Drawer */}
                    <div className="fixed inset-y-0 left-0 w-3/4 max-w-sm bg-zinc-900 border-r border-white/10 shadow-xl flex flex-col p-4 animate-in slide-in-from-left duration-300">
                        <div className="flex justify-between items-center mb-8 px-2">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold">TF</span>
                                </div>
                                <span className="text-white font-bold text-lg">TaskFlow</span>
                            </div>
                            <button onClick={toggleMenu} className="p-2 text-zinc-400 hover:text-white bg-white/5 rounded-lg">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <nav className="space-y-1">
                            {currentMenu.map((item: any) => {
                                const isActive = pathname === item.href;
                                return (
                                    <Link
                                        key={item.href}
                                        href={item.href}
                                        onClick={toggleMenu}
                                        className={`flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-colors ${isActive
                                            ? "bg-indigo-600 text-white"
                                            : "text-zinc-400 hover:text-white hover:bg-white/5"
                                            }`}
                                    >
                                        {/* @ts-ignore */}
                                        <item.icon className={`w-5 h-5 ${isActive ? "text-white" : "text-zinc-500"}`} />
                                        {item.name}
                                    </Link>
                                );
                            })}
                        </nav>

                        <div className="mt-auto pt-6 border-t border-white/10 text-xs text-zinc-500 text-center">
                            v1.0.0 • Mobile Mode
                        </div>
                    </div>
                </div>
            )}
        </header>
    );
}
