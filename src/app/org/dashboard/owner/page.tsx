import OwnerOverview from "@/components/org/OwnerOverview";
import { getOwnerStats } from "@/actions/organization";

export default async function OwnerDashboard() {
    const stats = await getOwnerStats();

    return (
        <OwnerOverview stats={stats} />
    );
}
