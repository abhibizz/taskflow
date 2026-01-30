"use client";

import { useState } from "react";
import { Shield, Settings, Trash2, StopCircle } from "lucide-react";
import { suspendOrganization, deleteOrganization, updateOrganization } from "@/actions/superadmin";

export default function OrgActionButtons({ orgId }: { orgId: string }) {
    const [isLoading, setIsLoading] = useState(false);

    const handleSuspend = async () => {
        if (!confirm("Are you sure you want to suspend this organization?")) return;
        setIsLoading(true);
        await suspendOrganization(orgId);
        setIsLoading(false);
        // In real app, revalidate path or router.refresh()
        window.location.reload();
    };

    const handleDelete = async () => {
        const confirmDelete = prompt("Type 'DELETE' to confirm deletion of this organization:");
        if (confirmDelete !== "DELETE") return;

        setIsLoading(true);
        await deleteOrganization(orgId);
        setIsLoading(false);
        window.location.href = "/superadmin/organizations";
    };

    return (
        <div className="space-y-6">
            {/* Header Actions - To be placed in header if needed, but for now we keep them contextual or specific */}

            {/* Danger Zone Actions */}
            <div className="flex flex-col gap-3">
                <button
                    onClick={handleSuspend}
                    disabled={isLoading}
                    className="w-full py-2 rounded-lg bg-orange-500/10 hover:bg-orange-500/20 text-orange-400 border border-orange-500/20 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                    <StopCircle className="w-4 h-4" /> Suspend Access
                </button>

                <button
                    onClick={handleDelete}
                    disabled={isLoading}
                    className="w-full py-2 rounded-lg bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/20 text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                    <Trash2 className="w-4 h-4" /> Delete Organization
                </button>
            </div>
        </div>
    );
}
