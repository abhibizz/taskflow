"use client";

import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { impersonateOrganization } from "@/actions/superadmin";
import { useRouter } from "next/navigation";

export default function ImpersonateButton({ orgId }: { orgId: string }) {
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleImpersonate = async () => {
        setIsLoading(true);
        const res = await impersonateOrganization(orgId);
        if (res.success && res.redirectUrl) {
            router.push(res.redirectUrl);
        }
        setIsLoading(false);
    };

    return (
        <button
            onClick={handleImpersonate}
            disabled={isLoading}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-sm font-bold shadow-lg shadow-indigo-500/20 transition-all flex items-center gap-2 disabled:opacity-50 disabled:cursor-wait"
        >
            <ExternalLink className="w-4 h-4" />
            {isLoading ? "Switching..." : "Impersonate"}
        </button>
    );
}
