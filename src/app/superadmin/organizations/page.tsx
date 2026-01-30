import { getOrganizations } from "@/actions/superadmin";
import OrgHeaderActions from "@/components/superadmin/OrgHeaderActions";
import OrgListInteractive from "@/components/superadmin/OrgListInteractive";

export default async function OrganizationsPage() {
    const organizations = await getOrganizations();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Organizations</h1>
                    <p className="text-zinc-400">Manage all {organizations.length} tenants on the platform.</p>
                </div>
                <OrgHeaderActions />
            </div>

            {/* Interactive List */}
            <OrgListInteractive initialOrganizations={organizations} />
        </div>
    );
}
