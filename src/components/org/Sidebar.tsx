"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Settings,
    CreditCard,
    Shield,
    Briefcase,
    FileText,
    CheckSquare,
    Clock,
    Target,
    MessageSquare,
    FolderOpen,
    BarChart3
} from "lucide-react";

export default function OrgSidebar() {
    const pathname = usePathname();

    // Determine role based on URL for this demo architecture
    const isOwner = pathname.includes("/owner");
    const isAdmin = pathname.includes("/admin");
    const isManager = pathname.includes("/manager");
    const isDoer = pathname.includes("/doer");

    const role = isOwner ? "owner" : isAdmin ? "admin" : isManager ? "manager" : "doer";

    const menus = {
        owner: [
            { name: "Home", href: "/org/dashboard/owner", icon: LayoutDashboard },
            { name: "Projects", href: "/org/dashboard/owner/projects", icon: FolderOpen },
            { name: "Task Board", href: "/org/dashboard/owner/tasks", icon: CheckSquare },
            { name: "Team", href: "/org/dashboard/owner/users", icon: Users },
            { name: "Departments", href: "/org/dashboard/owner/departments", icon: Briefcase },
            { name: "Reports", href: "/org/dashboard/owner/reports", icon: BarChart3 },
            { name: "Billing", href: "/org/dashboard/owner/billing", icon: CreditCard },
            { name: "Settings", href: "/org/dashboard/owner/settings", icon: Settings },
        ],
        admin: [
            { name: "Command Center", href: "/org/dashboard/admin", icon: LayoutDashboard },
            { name: "Staff Management", href: "/org/dashboard/admin/users", icon: Users },
            { name: "Approvals", href: "/org/dashboard/admin/approvals", icon: CheckSquare },
            { name: "Schedule", href: "/org/dashboard/admin/schedule", icon: Clock },
            { name: "Projects", href: "/org/dashboard/admin/projects", icon: FolderOpen },
            { name: "Reports", href: "/org/dashboard/admin/reports", icon: BarChart3 },
            { name: "Chat", href: "/org/dashboard/admin/messages", icon: MessageSquare },
            { name: "Settings", href: "/org/dashboard/admin/settings", icon: Settings },
        ],
        manager: [
            { name: "Overview", href: "/org/dashboard/manager", icon: LayoutDashboard },
            { name: "Projects", href: "/org/dashboard/manager/projects", icon: FolderOpen },
            { name: "Team Tasks", href: "/org/dashboard/manager/tasks", icon: CheckSquare },
            { name: "Calendar", href: "/org/dashboard/manager/calendar", icon: Clock },
            { name: "Reports", href: "/org/dashboard/manager/reports", icon: BarChart3 },
        ],
        doer: [
            { name: "My Workspace", href: "/org/dashboard/doer", icon: LayoutDashboard },
            { name: "My Tasks", href: "/org/dashboard/doer/tasks", icon: CheckSquare },
            { name: "Calendar", href: "/org/dashboard/doer/calendar", icon: Clock },
            { name: "Chat", href: "/org/dashboard/doer/messages", icon: MessageSquare },
            { name: "Files", href: "/org/dashboard/doer/files", icon: FileText },
        ]
    };

    // @ts-ignore
    const currentMenu = menus[role] || menus.doer;

    return (
        <aside className="hidden lg:flex w-64 bg-zinc-900 border-r border-white/5 h-screen flex-col fixed left-0 top-0">
            {/* Logo Area */}
            <div className="h-16 flex items-center px-6 border-b border-white/5">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center mr-3">
                    <span className="text-white font-bold">TF</span>
                </div>
                <span className="text-white font-bold text-lg">TaskFlow</span>
                <span className="ml-auto text-[10px] uppercase bg-white/10 text-white/50 px-2 py-0.5 rounded tracking-wider">
                    {role}
                </span>
            </div>

            {/* Navigation */}
            <nav className="flex-1 p-4 space-y-1">
                {currentMenu.map((item: any) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${isActive
                                ? "bg-indigo-600 text-white"
                                : "text-zinc-400 hover:text-white hover:bg-white/5"
                                }`}
                        >
                            <item.icon className={`w-4 h-4 ${isActive ? "text-white" : "text-zinc-500"}`} />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>

            {/* User Profile Footer */}
            <div className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500" />
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">Demo User</p>
                        <p className="text-xs text-zinc-500 truncate">{role}@example.com</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
