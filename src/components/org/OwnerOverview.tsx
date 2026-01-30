"use client";

import { Users, Calendar, FolderOpen, AlertTriangle } from "lucide-react";
import NeonStatCard from "./widgets/premium/NeonStatCard";
import LiveTeamTable from "./widgets/premium/LiveTeamTable";
import ApprovalsPanel from "./widgets/premium/ApprovalsPanel";
import ProductivityChart from "./widgets/premium/ProductivityChart";
import NeonProjectCards from "./widgets/premium/NeonProjectCards";
import TeamMembersList from "./widgets/premium/TeamMembersList";

export default function OwnerOverview({ stats }: { stats?: any }) {
    // Fallback if stats not provided
    const data = stats || {
        activeStaff: { value: "0/0", subValue: "Loading..." },
        pendingApprovals: { value: "0", subValue: "Loading..." },
        activeProjects: { value: "0", subValue: "-" },
        lateDeliverables: { value: "0", subValue: "-" },
        orgName: "Organization"
    };

    return (
        <div className="space-y-6 animate-in fade-in duration-700">
            {/* 1. Header Section */}
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-white mb-1">{data.orgName} Overview</h1>
                <p className="text-zinc-500 text-sm">Manage your company&apos;s operations.</p>
            </div>

            {/* 2. KPI Cards Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <NeonStatCard label="Active Staff" value={data.activeStaff.value} subValue={data.activeStaff.subValue} icon={Users} color="teal" />
                <NeonStatCard label="Pending Approvals" value={data.pendingApprovals.value} subValue={data.pendingApprovals.subValue} icon={Calendar} color="purple" />
                <NeonStatCard label="Active Projects" value={data.activeProjects.value} subValue={data.activeProjects.subValue} icon={FolderOpen} color="blue" />
                <NeonStatCard label="Late Deliverables" value={data.lateDeliverables.value} subValue={data.lateDeliverables.subValue} icon={AlertTriangle} color="orange" />
            </div>

            {/* 3. Middle Section: Team Table & Approvals */}
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                <div className="xl:col-span-2">
                    <LiveTeamTable />
                </div>
                <div className="xl:col-span-1">
                    <ApprovalsPanel />
                </div>
            </div>

            {/* 4. Bottom Section: Charts & Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <ProductivityChart />
                <NeonProjectCards />
                <TeamMembersList />
            </div>
        </div>
    );
}
