"use client";

import OrgSettingsPage from "@/app/org/dashboard/owner/settings/page";

// Reuse the robust Owner Settings page but we could restrict tabs if needed
// For now, the prompt asks for "Settings" in Admin, same premium level
export default function AdminSettingsPage() {
    return <OrgSettingsPage />;
}
