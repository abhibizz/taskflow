"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard, Building2, Palette, Users, DollarSign,
    BarChart3, CreditCard, Flag, Headphones, Bell, Shield, Settings,
    ChevronDown
} from "lucide-react";
import { useState } from "react";

export default function WhiteLabelSidebar() {
    const pathname = usePathname();
    const [expandedSections, setExpandedSections] = useState<string[]>(['organizations']);

    const toggleSection = (section: string) => {
        setExpandedSections(prev =>
            prev.includes(section)
                ? prev.filter(s => s !== section)
                : [...prev, section]
        );
    };

    const menuItems = [
        {
            name: "Overview",
            href: "/whitelabel/dashboard/overview",
            icon: LayoutDashboard
        },
        {
            name: "Organizations",
            href: "/whitelabel/dashboard/organizations",
            icon: Building2,
            section: "organizations",
            subItems: [
                { name: "All Organizations", href: "/whitelabel/dashboard/organizations" },
                { name: "Create New", href: "/whitelabel/dashboard/organizations/create" },
            ]
        },
        {
            name: "Branding",
            href: "/whitelabel/branding",
            icon: Palette
        },
        {
            name: "Partner Admins",
            href: "/whitelabel/dashboard/admins",
            icon: Users
        },
        {
            name: "Plans & Pricing",
            href: "/whitelabel/dashboard/plans",
            icon: DollarSign
        },
        {
            name: "Analytics",
            href: "/whitelabel/analytics",
            icon: BarChart3
        },
        {
            name: "Billing",
            href: "/whitelabel/billing",
            icon: CreditCard
        },
        {
            name: "Feature Controls",
            href: "/whitelabel/dashboard/features",
            icon: Flag
        },
        {
            name: "Support",
            href: "/whitelabel/dashboard/support",
            icon: Headphones
        },
        {
            name: "Notifications",
            href: "/whitelabel/dashboard/notifications",
            icon: Bell
        },
        {
            name: "Security",
            href: "/whitelabel/dashboard/security",
            icon: Shield
        },
        {
            name: "Settings",
            href: "/whitelabel/dashboard/settings",
            icon: Settings
        },
    ];

    return (
        <aside className="w-64 min-h-screen bg-zinc-950 border-r border-white/10 p-4 fixed left-0 top-0 overflow-y-auto">
            {/* Logo */}
            <div className="mb-8 px-2">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-purple-600 to-indigo-600 flex items-center justify-center text-white font-bold text-lg">
                        WL
                    </div>
                    <div>
                        <div className="font-bold text-white text-sm">White Label</div>
                        <div className="text-[10px] text-zinc-500 uppercase tracking-wider">Partner Portal</div>
                    </div>
                </div>
            </div>

            {/* Navigation */}
            <nav className="space-y-1">
                {menuItems.map((item) => {
                    const Icon = item.icon;
                    const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                    const isExpanded = item.section && expandedSections.includes(item.section);

                    return (
                        <div key={item.name}>
                            <Link
                                href={item.href}
                                className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-all group ${isActive
                                        ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                                        : 'text-zinc-400 hover:bg-white/5 hover:text-white'
                                    }`}
                                onClick={(e) => {
                                    if (item.subItems) {
                                        e.preventDefault();
                                        toggleSection(item.section!);
                                    }
                                }}
                            >
                                <div className="flex items-center gap-3">
                                    <Icon className="w-4 h-4" />
                                    <span className="text-sm font-medium">{item.name}</span>
                                </div>
                                {item.subItems && (
                                    <ChevronDown
                                        className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                                    />
                                )}
                            </Link>

                            {/* Sub-items */}
                            {item.subItems && isExpanded && (
                                <div className="ml-6 mt-1 space-y-1">
                                    {item.subItems.map((subItem) => {
                                        const isSubActive = pathname === subItem.href;
                                        return (
                                            <Link
                                                key={subItem.name}
                                                href={subItem.href}
                                                className={`block px-3 py-2 rounded-lg text-sm transition-all ${isSubActive
                                                        ? 'bg-indigo-500/20 text-indigo-400 font-medium'
                                                        : 'text-zinc-500 hover:bg-white/5 hover:text-zinc-300'
                                                    }`}
                                            >
                                                {subItem.name}
                                            </Link>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    );
                })}
            </nav>

            {/* Partner Info */}
            <div className="mt-8 p-4 rounded-xl bg-gradient-to-br from-purple-900/40 to-indigo-900/40 border border-purple-500/20">
                <div className="text-xs text-purple-300 font-bold uppercase tracking-wider mb-1">Your Plan</div>
                <div className="text-sm font-bold text-white">Pro Tier</div>
                <div className="text-xs text-zinc-400 mt-1">24/50 Organizations</div>
                <Link
                    href="/whitelabel/billing"
                    className="mt-3 block text-center py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-lg text-xs font-bold transition-all"
                >
                    Upgrade
                </Link>
            </div>
        </aside>
    );
}
