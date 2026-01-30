import OrgUserList from "@/components/org/OrgUserList";

export default function OrgUsersPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold tracking-tight mb-2">Team Members</h1>
                <p className="text-zinc-400">Manage access and roles for your organization members.</p>
            </div>

            <OrgUserList />
        </div>
    );
}
