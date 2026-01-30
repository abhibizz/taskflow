import WhiteLabelSidebar from "@/components/whitelabel/Sidebar";

export default function WhiteLabelLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950 to-slate-950">
            <WhiteLabelSidebar />
            <main className="flex-1 ml-64">
                {children}
            </main>
        </div>
    );
}
