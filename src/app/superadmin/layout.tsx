import Link from "next/link";
import {
    LayoutDashboard,
    Building2,
    Users,
    CreditCard,
    ShieldAlert,
    Settings,
    LogOut,
    Search,
    Bell,
    Menu,
    Flag
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function SuperAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-zinc-950 text-white font-sans selection:bg-indigo-500/30">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/10 flex flex-col fixed inset-y-0 left-0 z-50 bg-zinc-950">
                <div className="p-6 border-b border-white/10">
                    <Link href="/superadmin" className="flex items-center gap-2 font-bold text-xl tracking-tight">
                        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
                            TF
                        </div>
                        <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                            SuperAdmin
                        </span>
                    </Link>
                </div>

                <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
                    <p className="px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 mt-4">Platform</p>
                    <NavLink href="/superadmin" icon={LayoutDashboard}>Overview</NavLink>
                    <NavLink href="/superadmin/organizations" icon={Building2}>Organizations</NavLink>
                    <NavLink href="/superadmin/users" icon={Users}>Global Users</NavLink>

                    <p className="px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 mt-8">Revenue</p>
                    <NavLink href="/superadmin/billing" icon={CreditCard}>Billing & Plans</NavLink>

                    <p className="px-2 text-xs font-medium text-zinc-500 uppercase tracking-wider mb-2 mt-8">System</p>
                    <NavLink href="/superadmin/security" icon={ShieldAlert}>Security & Logs</NavLink>
                    <NavLink href="/superadmin/features" icon={Flag}>Feature Flags</NavLink>
                    <NavLink href="/superadmin/settings" icon={Settings}>Settings</NavLink>
                </nav>

                <div className="p-4 border-t border-white/10">
                    <button className="flex items-center gap-3 w-full px-2 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors text-sm">
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                    <div className="mt-4 px-2 text-xs text-zinc-600 flex justify-between">
                        <span>v2.4.0</span>
                        <span className="flex items-center gap-1"><div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div> Healthy</span>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 ml-64 flex flex-col min-h-screen">
                {/* Header */}
                <header className="h-16 border-b border-white/10 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-40 flex items-center justify-between px-8">
                    <div className="flex items-center gap-4 flex-1">
                        <div className="relative w-96">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                            <input
                                type="text"
                                placeholder="Search orgs, users, logs..."
                                className="w-full bg-white/5 border border-white/10 rounded-full pl-10 pr-4 py-1.5 text-sm text-zinc-300 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all placeholder:text-zinc-600"
                            />
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <button className="relative w-8 h-8 flex items-center justify-center text-zinc-400 hover:text-white transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border-2 border-zinc-950"></span>
                        </button>
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 border border-white/10"></div>
                    </div>
                </header>

                {/* Page Content */}
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}

function NavLink({ href, icon: Icon, children }: { href: string; icon: any; children: React.ReactNode }) {
    return (
        <Link
            href={href}
            className="flex items-center gap-3 px-3 py-2 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-all group text-sm font-medium"
        >
            <Icon className="w-4 h-4 text-zinc-500 group-hover:text-indigo-400 transition-colors" />
            {children}
        </Link>
    );
}
