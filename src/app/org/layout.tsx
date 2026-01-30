export default function OrgLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30">
            {children}
        </div>
    );
}
