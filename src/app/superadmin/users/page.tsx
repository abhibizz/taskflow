import { getGlobalUsers } from "@/actions/superadmin";
import UserListInteractive from "@/components/superadmin/UserListInteractive";

export default async function UsersPage() {
    const users = await getGlobalUsers();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight mb-2">Global Users</h1>
                    <p className="text-zinc-400">View and manage all {users.length} users across the platform.</p>
                </div>
            </div>

            <UserListInteractive initialUsers={users} />
        </div>
    );
}
