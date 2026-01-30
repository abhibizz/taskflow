import WhiteLabelSidebar from "@/components/whitelabel/Sidebar";

export default function WhiteLabelDashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="p-8">
            {children}
        </div>
    );
}
