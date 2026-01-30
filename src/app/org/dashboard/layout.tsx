import OrgSidebar from "@/components/org/Sidebar";
import GlobalTopBar from "@/components/org/GlobalTopBar";

export default function OrgDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-black text-white font-sans">
            <OrgSidebar />
            <main className="flex-1 ml-0 lg:ml-64 flex flex-col">
                <GlobalTopBar />
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
