import { getOrganizationById } from "@/actions/superadmin";
import {
    Building2,
    Users,
    CreditCard,
    Settings,
    Shield,
    Activity,
    HardDrive,
    Key,
    ExternalLink,
    MoreVertical
} from "lucide-react";
import Link from "next/link";
import OrgActionButtons from "@/components/superadmin/OrgActionButtons";
import ImpersonateButton from "@/components/superadmin/ImpersonateButton";
import SubscriptionManager from "@/components/superadmin/SubscriptionManager";

// Organization Details Page with Server Actions
export default async function OrganizationDetailsPage({ params }: { params: { orgId: string } }) {
    const org = await getOrganizationById(params.orgId);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-indigo-600 to-violet-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                        <Building2 className="w-8 h-8" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-white mb-1">{org.name}</h1>
                        <div className="flex items-center gap-2 text-zinc-400 text-sm">
                            <span className="font-mono bg-white/5 px-2 py-0.5 rounded border border-white/5">{org.slug}</span>
                            <span>•</span>
                            <span className="flex items-center gap-1.5 text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full border border-emerald-400/20 text-xs font-medium">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                {org.status}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex gap-3">
                    <button className="px-4 py-2 border border-white/10 text-zinc-300 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
                        Reset Password
                    </button>
                    <ImpersonateButton orgId={params.orgId} />
                    <button className="p-2 border border-white/10 text-zinc-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Grid Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                {/* Left Column - Main Info */}
                <div className="lg:col-span-2 space-y-8">

                    {/* Stats Overview */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div className="p-5 rounded-xl bg-zinc-900 border border-white/5">
                            <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium mb-2">
                                <Users className="w-4 h-4" /> Total Members
                            </div>
                            <div className="text-2xl font-bold text-white">{org.members.length}</div>
                        </div>
                        <div className="p-5 rounded-xl bg-zinc-900 border border-white/5">
                            <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium mb-2">
                                <HardDrive className="w-4 h-4" /> Storage Used
                            </div>
                            <div className="text-2xl font-bold text-white">{(org.storageUsed / 1000000000).toFixed(1)} GB</div>
                            <div className="w-full bg-white/5 h-1 mt-2 rounded-full overflow-hidden">
                                <div className="bg-indigo-500 h-full" style={{ width: `${(org.storageUsed / org.storageLimit) * 100}%` }}></div>
                            </div>
                        </div>
                        <div className="p-5 rounded-xl bg-zinc-900 border border-white/5">
                            <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium mb-2">
                                <Activity className="w-4 h-4" /> API Calls
                            </div>
                            <div className="text-2xl font-bold text-white">{org.apiCalls.toLocaleString()}</div>
                        </div>
                    </div>

                    {/* Member List */}
                    <div className="bg-zinc-900 border border-white/5 rounded-xl overflow-hidden">
                        <div className="px-6 py-4 border-b border-white/5 flex justify-between items-center">
                            <h3 className="font-semibold text-lg">Team Members</h3>
                            <button className="text-sm text-indigo-400 hover:text-indigo-300">View All</button>
                        </div>
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-zinc-500 uppercase bg-white/5">
                                <tr>
                                    <th className="px-6 py-3">Name</th>
                                    <th className="px-6 py-3">Role</th>
                                    <th className="px-6 py-3">Joined</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {org.members.map((member: any) => (
                                    <tr key={member.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-medium text-white">{member.name}</div>
                                            <div className="text-xs text-zinc-500">{member.email}</div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="px-2 py-1 rounded border border-white/10 bg-white/5 text-xs text-zinc-300">
                                                {member.role.replace('ORG_', '')}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-zinc-500">
                                            {member.joinedAt.toLocaleDateString()}
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                </div>

                {/* Right Column - Sidebar Info */}
                <div className="space-y-6">

                    {/* Plan Card */}
                    <div className="p-6 rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-white/10 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-600/10 blur-[50px] rounded-full pointer-events-none"></div>
                        <h3 className="text-zinc-400 font-medium text-sm mb-4 flex items-center gap-2">
                            <CreditCard className="w-4 h-4" /> Current Plan
                        </h3>
                        <div className="text-2xl font-bold text-white mb-1">{org.plan.name} Plan</div>
                        <div className="text-zinc-500 text-sm mb-6">${org.plan.price}/month</div>
                        <div className="space-y-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-400">Next Invoice</span>
                                <span className="text-white">Oct 24, 2026</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-zinc-400">Status</span>
                                <span className="text-emerald-400">Active</span>
                            </div>
                        </div>
                        <SubscriptionManager orgId={params.orgId} currentStatus={org.status} />
                    </div>

                    {/* API Keys Widget */}
                    <div className="p-6 rounded-xl bg-zinc-900 border border-white/5">
                        <h3 className="text-white font-semibold mb-4 flex items-center gap-2">
                            <Key className="w-4 h-4 text-zinc-400" /> API Keys
                        </h3>
                        <div className="space-y-3 mb-4">
                            <div className="p-3 rounded bg-black/40 border border-white/5 flex justify-between items-center">
                                <div>
                                    <div className="text-xs font-bold text-zinc-300">Production Key</div>
                                    <div className="text-[10px] text-zinc-500 font-mono">pk_live_...94k2</div>
                                </div>
                                <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
                            </div>
                        </div>
                        <button className="w-full py-2 rounded-lg border border-dashed border-zinc-700 text-zinc-500 hover:text-zinc-300 hover:border-zinc-500 hover:bg-white/5 text-sm font-medium transition-colors">
                            + Generate New Key
                        </button>
                    </div>

                    {/* Danger Zone */}
                    <div className="p-6 rounded-xl bg-red-500/5 border border-red-500/10">
                        <h3 className="text-red-400 font-semibold mb-2 flex items-center gap-2">
                            <Shield className="w-4 h-4" /> Danger Zone
                        </h3>
                        <p className="text-xs text-red-400/70 mb-4">
                            Suspend access or delete this organization permanently.
                        </p>
                        <OrgActionButtons orgId={params.orgId} />
                    </div>

                </div>
            </div>
        </div >
    );
}
