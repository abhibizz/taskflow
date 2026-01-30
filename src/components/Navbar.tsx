import Link from "next/link";
import { cn } from "@/lib/utils";

export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 transition-all duration-300 bg-background/80 backdrop-blur-md border-b border-white/10">
            <div className="flex items-center gap-2">
                <Link href="/" className="text-xl font-bold tracking-tight text-foreground flex items-center gap-2">
                    <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold">
                        T
                    </div>
                    TaskFlow
                </Link>
            </div>

            <div className="hidden md:flex items-center gap-8">
                <Link href="#features" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Features
                </Link>
                <Link href="#dashboards" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Dashboards
                </Link>
                <Link href="#pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Pricing
                </Link>
                <Link href="#docs" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">
                    Docs
                </Link>
            </div>

            <div className="flex items-center gap-4">
                <Link href="/login" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors hidden sm:block">
                    Log in
                </Link>
                <Link
                    href="/signup"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-4 py-2 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                >
                    Get Started Free
                </Link>
            </div>
        </nav>
    );
}
